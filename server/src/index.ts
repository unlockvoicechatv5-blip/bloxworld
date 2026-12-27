import express,{type Request,type Response,type NextFunction} from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import bcrypt from 'bcryptjs';
import {createHash,randomBytes} from 'node:crypto';
import {Prisma,PrismaClient} from '@prisma/client';
import {z} from 'zod';

const prisma=new PrismaClient();
const app=express();
const port=Number(process.env.PORT??4000);
const origin=process.env.APP_ORIGIN??'http://localhost:5173';
const isProduction=process.env.NODE_ENV==='production';
const cookieName='bv_session';
const sessionMs=1000*60*60*24*14;
app.disable('x-powered-by');
app.use(helmet());
app.use(cors({origin,credentials:true}));
app.use(express.json({limit:'16kb'}));
app.use('/api/auth',rateLimit({windowMs:15*60*1000,limit:20,standardHeaders:true,legacyHeaders:false}));

function hashToken(token:string){return createHash('sha256').update(token).digest('hex');}
function cookie(req:Request,name:string){const raw=req.headers.cookie??'';for(const part of raw.split(';')){const [key,...rest]=part.trim().split('=');if(key===name)return decodeURIComponent(rest.join('='));}return undefined;}
function setSessionCookie(res:Response,token:string){res.setHeader('Set-Cookie',`${cookieName}=${encodeURIComponent(token)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${Math.floor(sessionMs/1000)}${isProduction?'; Secure':''}`);}
function clearSessionCookie(res:Response){res.setHeader('Set-Cookie',`${cookieName}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0${isProduction?'; Secure':''}`);}
async function currentUser(req:Request){const token=cookie(req,cookieName);if(!token)return null;const session=await prisma.session.findUnique({where:{tokenHash:hashToken(token)},include:{user:true}});if(!session||session.expiresAt<=new Date()){if(session)await prisma.session.delete({where:{id:session.id}});return null;}return session.user;}
const registerSchema=z.object({username:z.string().trim().min(3).max(24).regex(/^[a-zA-Z0-9_]+$/),email:z.string().trim().email().max(254),password:z.string().min(10).max(72)});
const loginSchema=z.object({email:z.string().trim().email().max(254),password:z.string().min(1).max(72)});
async function createSession(userId:string,res:Response){const token=randomBytes(32).toString('base64url');await prisma.session.create({data:{userId,tokenHash:hashToken(token),expiresAt:new Date(Date.now()+sessionMs)}});setSessionCookie(res,token);}
app.get('/api/health',(_req,res)=>res.json({ok:true,service:'blockverse-api',version:'0.1.0'}));
app.post('/api/auth/register',async(req,res)=>{const parsed=registerSchema.safeParse(req.body);if(!parsed.success)return res.status(400).json({error:'Invalid registration details.'});const{username,email,password}=parsed.data;try{const passwordHash=await bcrypt.hash(password,12);const user=await prisma.user.create({data:{username,email:email.toLowerCase(),passwordHash},select:{id:true,username:true,email:true,createdAt:true}});await createSession(user.id,res);return res.status(201).json({user});}catch(error){if((error as {code?:string}).code==='P2002')return res.status(409).json({error:'That username or email is already in use.'});console.error('Registration failed',error);return res.status(500).json({error:'Could not create the account.'});}});
app.post('/api/auth/login',async(req,res)=>{const parsed=loginSchema.safeParse(req.body);if(!parsed.success)return res.status(400).json({error:'Enter a valid email and password.'});const user=await prisma.user.findUnique({where:{email:parsed.data.email.toLowerCase()}});if(!user||!(await bcrypt.compare(parsed.data.password,user.passwordHash)))return res.status(401).json({error:'Email or password is incorrect.'});await createSession(user.id,res);return res.json({user:{id:user.id,username:user.username,email:user.email,createdAt:user.createdAt}});});
app.post('/api/auth/logout',async(req,res)=>{const token=cookie(req,cookieName);if(token)await prisma.session.deleteMany({where:{tokenHash:hashToken(token)}});clearSessionCookie(res);return res.status(204).end();});
app.get('/api/auth/me',async(req,res)=>{const user=await currentUser(req);if(!user)return res.status(401).json({error:'Not signed in.'});return res.json({user:{id:user.id,username:user.username,email:user.email,createdAt:user.createdAt}});});

app.get('/api/avatar',async(req,res)=>{const user=await currentUser(req);if(!user)return res.status(401).json({error:'Sign in required.'});return res.json({avatar:user.avatarData});});
app.put('/api/avatar',async(req,res)=>{const user=await currentUser(req);if(!user)return res.status(401).json({error:'Sign in required.'});const parsed=z.record(z.unknown()).safeParse(req.body);if(!parsed.success)return res.status(400).json({error:'Invalid avatar settings.'});const avatar=await prisma.user.update({where:{id:user.id},data:{avatarData:parsed.data as Prisma.InputJsonValue},select:{avatarData:true}});return res.json({avatar:avatar.avatarData});});

app.get('/api/projects',async(req,res)=>{const user=await currentUser(req);if(!user)return res.status(401).json({error:'Sign in required.'});const projects=await prisma.project.findMany({where:{ownerId:user.id},orderBy:{updatedAt:'desc'},select:{id:true,title:true,description:true,status:true,createdAt:true,updatedAt:true}});return res.json({projects});});
app.post('/api/projects',async(req,res)=>{const user=await currentUser(req);if(!user)return res.status(401).json({error:'Sign in required.'});const schema=z.object({title:z.string().trim().min(1).max(80),description:z.string().max(500).optional()});const parsed=schema.safeParse(req.body);if(!parsed.success)return res.status(400).json({error:'Project title or description is invalid.'});const project=await prisma.project.create({data:{ownerId:user.id,title:parsed.data.title,description:parsed.data.description??''},select:{id:true,title:true,description:true,status:true,createdAt:true,updatedAt:true}});return res.status(201).json({project});});

app.patch('/api/projects/:id',async(req,res)=>{const user=await currentUser(req);if(!user)return res.status(401).json({error:'Sign in required.'});const schema=z.object({title:z.string().trim().min(1).max(80).optional(),description:z.string().max(500).optional(),scene:z.record(z.unknown()).optional()});const parsed=schema.safeParse(req.body);if(!parsed.success||Object.keys(parsed.data??{}).length===0)return res.status(400).json({error:'No valid project changes supplied.'});const owned=await prisma.project.findFirst({where:{id:req.params.id,ownerId:user.id},select:{id:true}});if(!owned)return res.status(404).json({error:'Project not found.'});const data:Prisma.ProjectUpdateInput={};if(parsed.data.title!==undefined)data.title=parsed.data.title;if(parsed.data.description!==undefined)data.description=parsed.data.description;if(parsed.data.scene!==undefined)data.scene=parsed.data.scene as Prisma.InputJsonValue;const project=await prisma.project.update({where:{id:owned.id},data,select:{id:true,title:true,description:true,status:true,createdAt:true,updatedAt:true}});return res.json({project});});
app.delete('/api/projects/:id',async(req,res)=>{const user=await currentUser(req);if(!user)return res.status(401).json({error:'Sign in required.'});const result=await prisma.project.deleteMany({where:{id:req.params.id,ownerId:user.id}});if(result.count===0)return res.status(404).json({error:'Project not found.'});return res.status(204).end();});

app.get('/api/favorites',async(req,res)=>{const user=await currentUser(req);if(!user)return res.status(401).json({error:'Sign in required.'});const rows=await prisma.favorite.findMany({where:{userId:user.id},select:{worldId:true}});return res.json({worldIds:rows.map(row=>row.worldId)});});
app.post('/api/favorites/:worldId',async(req,res)=>{const user=await currentUser(req);if(!user)return res.status(401).json({error:'Sign in required.'});const worldId=z.string().min(1).max(100).safeParse(req.params.worldId);if(!worldId.success)return res.status(400).json({error:'Invalid world id.'});await prisma.favorite.upsert({where:{userId_worldId:{userId:user.id,worldId:worldId.data}},create:{userId:user.id,worldId:worldId.data},update:{}});return res.status(204).end();});
app.delete('/api/favorites/:worldId',async(req,res)=>{const user=await currentUser(req);if(!user)return res.status(401).json({error:'Sign in required.'});await prisma.favorite.deleteMany({where:{userId:user.id,worldId:req.params.worldId}});return res.status(204).end();});
app.use((err:unknown,_req:Request,res:Response,_next:NextFunction)=>{console.error('Unhandled API error',err);if(!res.headersSent)res.status(500).json({error:'Unexpected server error.'});});
const server=app.listen(port,()=>console.log(`BLOCKVERSE API listening on ${port}`));
async function shutdown(){server.close();await prisma.$disconnect();}
process.on('SIGINT',()=>void shutdown());process.on('SIGTERM',()=>void shutdown());
