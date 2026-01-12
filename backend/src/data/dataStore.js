/**
 * In-Memory Data Store
 * Simple data storage for development - will be replaced with database later
 */

const { v4: uuidv4 } = require('uuid');

// Initial artwork data with static model paths
const artworks = [
    {
        id: 'art-001',
        name: 'My New Statue',
        artist: 'Artist Name',
        year: '2024',
        type: 'statue',
        description: 'Description here',
        modelUrl: '/assets/models/gothic_window.glb',  // Your file path
        thumbnailUrl: '/assets/images/gothic_window.png',
        scale: 1.0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    }
];

// Initial location data
const locations = [
    {
        id: 'loc-001',
        name: 'Main Hall - Center',
        museum: 'Louvre Museum',
        description: 'Central rotunda with marble floors and natural skylight.',
        coordinates: { lat: 48.8606, lng: 2.3376 },
        arMarkerUrl: null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: 'loc-002',
        name: 'Greek Wing - North Alcove',
        museum: 'Louvre Museum',
        description: 'Classical architecture with Ionic columns.',
        coordinates: { lat: 48.8608, lng: 2.3378 },
        arMarkerUrl: null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: 'loc-003',
        name: 'Renaissance Gallery',
        museum: 'Uffizi Gallery',
        description: 'Long corridor with natural lighting from large windows.',
        coordinates: { lat: 43.7677, lng: 11.2553 },
        arMarkerUrl: null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    }
];

// Initial placement data
const placements = [
    {
        id: 'place-001',
        artworkId: 'art-001',
        locationId: 'loc-001',
        active: true,
        position: { x: 0, y: 0, z: -2 },
        rotation: { x: 0, y: 0, z: 0 },
        scale: 1.0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: 'place-002',
        artworkId: 'art-002',
        locationId: 'loc-002',
        active: true,
        position: { x: 0, y: 0, z: -2 },
        rotation: { x: 0, y: 45, z: 0 },
        scale: 1.2,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    }
];

// Data Store Object
const dataStore = {
    artworks,
    locations,
    placements,

    // Generate new ID
    generateId(prefix) {
        return `${prefix}-${uuidv4().substring(0, 8)}`;
    },

    // Artwork methods
    getAllArtworks() {
        return [...this.artworks];
    },

    getArtworkById(id) {
        return this.artworks.find(a => a.id === id) || null;
    },

    createArtwork(data) {
        const artwork = {
            id: this.generateId('art'),
            ...data,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        this.artworks.push(artwork);
        return artwork;
    },

    updateArtwork(id, data) {
        const index = this.artworks.findIndex(a => a.id === id);
        if (index === -1) return null;
        
        this.artworks[index] = {
            ...this.artworks[index],
            ...data,
            id, // Prevent ID change
            updatedAt: new Date().toISOString()
        };
        return this.artworks[index];
    },

    deleteArtwork(id) {
        const index = this.artworks.findIndex(a => a.id === id);
        if (index === -1) return false;
        
        this.artworks.splice(index, 1);
        // Also delete related placements
        this.placements = this.placements.filter(p => p.artworkId !== id);
        return true;
    },

    // Location methods
    getAllLocations() {
        return [...this.locations];
    },

    getLocationById(id) {
        return this.locations.find(l => l.id === id) || null;
    },

    createLocation(data) {
        const location = {
            id: this.generateId('loc'),
            ...data,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        this.locations.push(location);
        return location;
    },

    updateLocation(id, data) {
        const index = this.locations.findIndex(l => l.id === id);
        if (index === -1) return null;
        
        this.locations[index] = {
            ...this.locations[index],
            ...data,
            id,
            updatedAt: new Date().toISOString()
        };
        return this.locations[index];
    },

    deleteLocation(id) {
        const index = this.locations.findIndex(l => l.id === id);
        if (index === -1) return false;
        
        this.locations.splice(index, 1);
        this.placements = this.placements.filter(p => p.locationId !== id);
        return true;
    },

    // Placement methods
    getAllPlacements() {
        return [...this.placements];
    },

    getPlacementById(id) {
        return this.placements.find(p => p.id === id) || null;
    },

    getPlacementsByLocation(locationId) {
        return this.placements.filter(p => p.locationId === locationId && p.active);
    },

    getActivePlacements() {
        return this.placements.filter(p => p.active);
    },

    createPlacement(data) {
        const placement = {
            id: this.generateId('place'),
            ...data,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        this.placements.push(placement);
        return placement;
    },

    updatePlacement(id, data) {
        const index = this.placements.findIndex(p => p.id === id);
        if (index === -1) return null;
        
        this.placements[index] = {
            ...this.placements[index],
            ...data,
            id,
            updatedAt: new Date().toISOString()
        };
        return this.placements[index];
    },

    deletePlacement(id) {
        const index = this.placements.findIndex(p => p.id === id);
        if (index === -1) return false;
        
        this.placements.splice(index, 1);
        return true;
    },

    // Get placement with full artwork and location data
    getPlacementWithDetails(id) {
        const placement = this.getPlacementById(id);
        if (!placement) return null;

        return {
            ...placement,
            artwork: this.getArtworkById(placement.artworkId),
            location: this.getLocationById(placement.locationId)
        };
    },

    getAllPlacementsWithDetails() {
        return this.placements.map(p => ({
            ...p,
            artwork: this.getArtworkById(p.artworkId),
            location: this.getLocationById(p.locationId)
        }));
    }
};

module.exports = dataStore;
