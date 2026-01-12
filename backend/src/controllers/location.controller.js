/**
 * Location Controller
 * Handles all location-related business logic
 */

const dataStore = require('../data/dataStore');

const locationController = {
    // GET /api/locations
    getAll: (req, res) => {
        try {
            const { museum } = req.query;
            let locations = dataStore.getAllLocations();
            
            // Filter by museum if provided
            if (museum) {
                locations = locations.filter(l => 
                    l.museum.toLowerCase().includes(museum.toLowerCase())
                );
            }
            
            res.json({
                success: true,
                count: locations.length,
                data: locations
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    },

    // GET /api/locations/:id
    getById: (req, res) => {
        try {
            const location = dataStore.getLocationById(req.params.id);
            
            if (!location) {
                return res.status(404).json({
                    success: false,
                    error: 'Location not found'
                });
            }
            
            res.json({
                success: true,
                data: location
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    },

    // GET /api/locations/:id/placements
    getLocationPlacements: (req, res) => {
        try {
            const location = dataStore.getLocationById(req.params.id);
            
            if (!location) {
                return res.status(404).json({
                    success: false,
                    error: 'Location not found'
                });
            }
            
            const placements = dataStore.getPlacementsByLocation(req.params.id);
            const placementsWithArtwork = placements.map(p => ({
                ...p,
                artwork: dataStore.getArtworkById(p.artworkId)
            }));
            
            res.json({
                success: true,
                location: location,
                count: placementsWithArtwork.length,
                data: placementsWithArtwork
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    },

    // POST /api/locations
    create: (req, res) => {
        try {
            const { name, museum, description, coordinates, arMarkerUrl } = req.body;
            
            // Validation
            if (!name || !museum) {
                return res.status(400).json({
                    success: false,
                    error: 'Name and museum are required'
                });
            }
            
            const location = dataStore.createLocation({
                name,
                museum,
                description: description || '',
                coordinates: coordinates || { lat: 0, lng: 0 },
                arMarkerUrl: arMarkerUrl || null
            });
            
            res.status(201).json({
                success: true,
                data: location
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    },

    // PUT /api/locations/:id
    update: (req, res) => {
        try {
            const location = dataStore.updateLocation(req.params.id, req.body);
            
            if (!location) {
                return res.status(404).json({
                    success: false,
                    error: 'Location not found'
                });
            }
            
            res.json({
                success: true,
                data: location
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    },

    // DELETE /api/locations/:id
    delete: (req, res) => {
        try {
            const deleted = dataStore.deleteLocation(req.params.id);
            
            if (!deleted) {
                return res.status(404).json({
                    success: false,
                    error: 'Location not found'
                });
            }
            
            res.json({
                success: true,
                message: 'Location deleted successfully'
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    }
};

module.exports = locationController;
