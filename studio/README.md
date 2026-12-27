# BLOCKVERSE STUDIO

Original browser-based 3D scene editor foundation for desktop and Android browsers.

## Included
- Three.js 3D viewport, orbit camera, lighting and grid
- Box, Sphere, Cylinder and Plane primitives
- Explorer and direct viewport selection
- Position, rotation, scale and color properties
- Move, rotate and scale gizmos with snapping
- Undo/redo, local save, JSON import/export
- Responsive mobile layout and PWA manifest/offline shell

## Run
Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Build with `npm run build`. This is an editor foundation, not a complete Roblox Studio replacement or Roblox-compatible runtime. Luau execution, terrain, animation, UI authoring, multiplayer simulation, collaboration, publishing and native Android packaging are future milestones. The current Android version runs in a mobile browser; add it to the home screen after hosting over HTTPS.

MIT license for original starter code; dependencies retain their own licenses.
