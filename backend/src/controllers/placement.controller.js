/**
 * Placement Controller
 * Handles all placement-related business logic
 */

const dataStore = require('../data/dataStore');

const placementController = {
    // GET /api/placements
    getAll: (req, res) => {
        try {
            const { active, detailed } = req.query;
            let placements;
            
            if (detailed === 'true') {
                placements = dataStore.getAllPlacementsWithDetails();
            } else {
                placements = dataStore.getAllPlacements();
            }
            
            // Filter by active status if provided
            if (active !== undefined) {
                const isActive = active === 'true';
                placements = placements.filter(p => p.active === isActive);
            }
            
            res.json({
                success: true,
                count: placements.length,
                data: placements
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    },

    // GET /api/placements/active
    getActive: (req, res) => {
        try {
            const placements = dataStore.getActivePlacements().map(p => ({
                ...p,
                artwork: dataStore.getArtworkById(p.artworkId),
                location: dataStore.getLocationById(p.locationId)
            }));
            
            res.json({
                success: true,
                count: placements.length,
                data: placements
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    },

    // GET /api/placements/:id
    getById: (req, res) => {
        try {
            const { detailed } = req.query;
            let placement;
            
            if (detailed === 'true') {
                placement = dataStore.getPlacementWithDetails(req.params.id);
            } else {
                placement = dataStore.getPlacementById(req.params.id);
            }
            
            if (!placement) {
                return res.status(404).json({
                    success: false,
                    error: 'Placement not found'
                });
            }
            
            res.json({
                success: true,
                data: placement
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    },

    // POST /api/placements
    create: (req, res) => {
        try {
            const { artworkId, locationId, active, position, rotation, scale } = req.body;
            
            // Validation
            if (!artworkId || !locationId) {
                return res.status(400).json({
                    success: false,
                    error: 'artworkId and locationId are required'
                });
            }
            
            // Verify artwork exists
            if (!dataStore.getArtworkById(artworkId)) {
                return res.status(400).json({
                    success: false,
                    error: 'Artwork not found'
                });
            }
            
            // Verify location exists
            if (!dataStore.getLocationById(locationId)) {
                return res.status(400).json({
                    success: false,
                    error: 'Location not found'
                });
            }
            
            const placement = dataStore.createPlacement({
                artworkId,
                locationId,
                active: active !== undefined ? active : true,
                position: position || { x: 0, y: 0, z: -2 },
                rotation: rotation || { x: 0, y: 0, z: 0 },
                scale: scale || 1.0
            });
            
            res.status(201).json({
                success: true,
                data: placement
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    },

    // PUT /api/placements/:id
    update: (req, res) => {
        try {
            // If updating artworkId or locationId, verify they exist
            if (req.body.artworkId && !dataStore.getArtworkById(req.body.artworkId)) {
                return res.status(400).json({
                    success: false,
                    error: 'Artwork not found'
                });
            }
            
            if (req.body.locationId && !dataStore.getLocationById(req.body.locationId)) {
                return res.status(400).json({
                    success: false,
                    error: 'Location not found'
                });
            }
            
            const placement = dataStore.updatePlacement(req.params.id, req.body);
            
            if (!placement) {
                return res.status(404).json({
                    success: false,
                    error: 'Placement not found'
                });
            }
            
            res.json({
                success: true,
                data: placement
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    },

    // PATCH /api/placements/:id/toggle
    toggleActive: (req, res) => {
        try {
            const placement = dataStore.getPlacementById(req.params.id);
            
            if (!placement) {
                return res.status(404).json({
                    success: false,
                    error: 'Placement not found'
                });
            }
            
            const updated = dataStore.updatePlacement(req.params.id, {
                active: !placement.active
            });
            
            res.json({
                success: true,
                data: updated
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    },

    // DELETE /api/placements/:id
    delete: (req, res) => {
        try {
            const deleted = dataStore.deletePlacement(req.params.id);
            
            if (!deleted) {
                return res.status(404).json({
                    success: false,
                    error: 'Placement not found'
                });
            }
            
            res.json({
                success: true,
                message: 'Placement deleted successfully'
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    }
};

module.exports = placementController;
