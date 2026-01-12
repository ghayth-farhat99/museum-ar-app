# MuseumAR - Full Stack Web AR Application

A full-stack Angular + Node.js application for placing 3D artwork (statues, paintings) in augmented reality using WebXR camera-based environment detection.

## 🏗️ Project Structure

```
museum-ar-project/
├── backend/                    # Node.js + Express API
│   ├── src/
│   │   ├── controllers/        # Request handlers
│   │   ├── routes/             # API routes
│   │   ├── data/               # Data store (in-memory)
│   │   └── server.js           # Main server file
│   ├── public/                 # Static assets (3D models, images)
│   └── package.json
│
├── frontend/                   # Angular 17 Application
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/     # Angular components
│   │   │   │   ├── home/       # Landing page
│   │   │   │   ├── gallery/    # Artwork gallery
│   │   │   │   ├── ar-viewer/  # AR experience
│   │   │   │   └── admin/      # Admin panel
│   │   │   ├── services/       # API service
│   │   │   └── models/         # TypeScript interfaces
│   │   ├── environments/       # Environment configs
│   │   └── styles.scss         # Global styles
│   └── package.json
│
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm 9+
- Angular CLI (optional, for development)

### 1. Start the Backend

```bash
cd backend

# Install dependencies
npm install

# Start development server
npm run dev

# Or start production server
npm start
```

The API will be running at: `http://localhost:3000`

### 2. Start the Frontend

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

The app will be running at: `http://localhost:4200`

## 📡 API Endpoints

### Artworks
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/artworks` | Get all artworks |
| GET | `/api/artworks/:id` | Get artwork by ID |
| POST | `/api/artworks` | Create new artwork |
| PUT | `/api/artworks/:id` | Update artwork |
| DELETE | `/api/artworks/:id` | Delete artwork |

### Locations
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/locations` | Get all locations |
| GET | `/api/locations/:id` | Get location by ID |
| GET | `/api/locations/:id/placements` | Get placements for location |
| POST | `/api/locations` | Create new location |
| PUT | `/api/locations/:id` | Update location |
| DELETE | `/api/locations/:id` | Delete location |

### Placements
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/placements` | Get all placements |
| GET | `/api/placements/active` | Get active placements |
| GET | `/api/placements/:id` | Get placement by ID |
| POST | `/api/placements` | Create new placement |
| PUT | `/api/placements/:id` | Update placement |
| PATCH | `/api/placements/:id/toggle` | Toggle active status |
| DELETE | `/api/placements/:id` | Delete placement |

## 🔮 AR Features

### WebXR Integration

The app uses Google's `<model-viewer>` component for AR capabilities:

- **WebXR** - Native browser AR on Chrome/Edge (Android)
- **Scene Viewer** - Google's AR viewer (Android fallback)
- **Quick Look** - Apple's AR viewer (iOS Safari)

### How AR Works

1. User selects an artwork from the gallery
2. Clicks "View in AR" or the AR button
3. Camera activates and detects surfaces
4. User taps to place the 3D model
5. Pinch to resize, drag to reposition

### AR Requirements

- **Android:** Chrome 79+ with ARCore
- **iOS:** Safari 12+ with ARKit (iPhone 6s+)
- **HTTPS:** Required for camera access

## 🎨 Adding 3D Models

### Supported Formats
- **GLB** (recommended) - Binary glTF, single file
- **GLTF** - JSON-based with separate assets

### Adding Models

1. Place GLB files in `backend/public/models/`
2. Create artwork via Admin Panel or API:

```json
{
  "name": "My Statue",
  "artist": "Artist Name",
  "type": "statue",
  "modelUrl": "/assets/models/my-statue.glb",
  "scale": 1.0
}
```

### Free 3D Model Resources
- [Sketchfab](https://sketchfab.com/features/free-3d-models)
- [Google Poly](https://poly.pizza/)
- [Smithsonian 3D](https://3d.si.edu/)

## 🛠️ Development

### Backend Development

```bash
cd backend
npm run dev    # Hot reload with nodemon
```

### Frontend Development

```bash
cd frontend
npm start      # Angular dev server with hot reload
```

### Building for Production

```bash
# Backend - no build needed, just run
cd backend && npm start

# Frontend - build Angular app
cd frontend && npm run build
# Output in: frontend/dist/museum-ar-frontend/
```

## 📱 Testing AR

### Local Development

AR requires HTTPS. For local testing:

1. **Use ngrok** (recommended):
```bash
ngrok http 4200
# Use the HTTPS URL provided
```

2. **Self-signed certificate**:
```bash
ng serve --ssl
```

### Device Testing

1. Ensure device and computer on same network
2. Start servers with host binding:
```bash
# Backend
PORT=3000 node src/server.js

# Frontend
ng serve --host 0.0.0.0
```
3. Access via `https://YOUR_IP:4200`

## 🗄️ Future: Database Integration

The current version uses in-memory storage. To add a database:

1. Install database driver (e.g., `mongoose` for MongoDB)
2. Create database connection in `backend/src/config/`
3. Replace `dataStore.js` with database models
4. Update controllers to use database operations

Example MongoDB integration:
```javascript
// backend/src/models/artwork.model.js
const mongoose = require('mongoose');

const artworkSchema = new mongoose.Schema({
  name: { type: String, required: true },
  artist: String,
  type: { type: String, enum: ['statue', 'painting', 'relief'] },
  modelUrl: { type: String, required: true },
  // ...
}, { timestamps: true });

module.exports = mongoose.model('Artwork', artworkSchema);
```

## 🐛 Troubleshooting

### AR Not Working

1. Check device supports WebXR/ARCore/ARKit
2. Ensure HTTPS connection
3. Grant camera permissions
4. Check model URL is accessible

### API Connection Failed

1. Verify backend is running on port 3000
2. Check CORS settings if using different ports
3. Verify frontend environment.ts has correct API URL

### Models Not Loading

1. Check model URL in browser's network tab
2. Verify CORS headers for external models
3. Check file format (GLB/GLTF supported)

## 📄 License

MIT License

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Make changes
4. Submit pull request

---

**MuseumAR** - Experience Art Beyond Boundaries 🎨
