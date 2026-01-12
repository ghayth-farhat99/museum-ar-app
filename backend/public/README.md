# Public Assets

This folder contains static assets served by the backend.

## Structure

```
public/
├── models/          # 3D models (GLB/GLTF format)
│   ├── statue-david.glb
│   ├── statue-venus.glb
│   └── ...
├── images/          # Thumbnails and images
│   ├── david-thumb.jpg
│   └── ...
└── README.md
```

## Adding 3D Models

1. Place GLB/GLTF files in the `models/` directory
2. Update the artwork entry in the API with the correct path
3. Models are accessible at: `http://localhost:3000/assets/models/filename.glb`

## Supported Formats

- **GLB** (recommended) - Binary glTF, single file
- **GLTF** - JSON-based format with separate assets

## Sample Models

For testing, you can use free models from:
- [Sketchfab](https://sketchfab.com/features/free-3d-models)
- [Google Poly](https://poly.pizza/)
- [Three.js Examples](https://threejs.org/examples/)

## Placeholder

Until you add your own models, the system uses a fallback astronaut model from Google's model-viewer examples.
