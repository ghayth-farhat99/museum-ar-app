/**
 * Artwork Controller
 * Handles all artwork-related business logic
 */

const dataStore = require('../data/dataStore');

const artworkController = {
    // GET /api/artworks
    getAll: (req, res) => {
        try {
            const { type } = req.query;
            let artworks = dataStore.getAllArtworks();
            
            // Filter by type if provided
            if (type) {
                artworks = artworks.filter(a => a.type === type);
            }
            
            res.json({
                success: true,
                count: artworks.length,
                data: artworks
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    },

    // GET /api/artworks/:id
    getById: (req, res) => {
        try {
            const artwork = dataStore.getArtworkById(req.params.id);
            
            if (!artwork) {
                return res.status(404).json({
                    success: false,
                    error: 'Artwork not found'
                });
            }
            
            res.json({
                success: true,
                data: artwork
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    },

    // POST /api/artworks
    create: (req, res) => {
        try {
            const { name, artist, year, type, description, modelUrl, thumbnailUrl, scale } = req.body;
            
            // Validation
            if (!name || !type || !modelUrl) {
                return res.status(400).json({
                    success: false,
                    error: 'Name, type, and modelUrl are required'
                });
            }
            
            const artwork = dataStore.createArtwork({
                name,
                artist: artist || 'Unknown',
                year: year || 'Unknown',
                type,
                description: description || '',
                modelUrl,
                thumbnailUrl: thumbnailUrl || null,
                scale: scale || 1.0
            });
            
            res.status(201).json({
                success: true,
                data: artwork
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    },

    // PUT /api/artworks/:id
    update: (req, res) => {
        try {
            const artwork = dataStore.updateArtwork(req.params.id, req.body);
            
            if (!artwork) {
                return res.status(404).json({
                    success: false,
                    error: 'Artwork not found'
                });
            }
            
            res.json({
                success: true,
                data: artwork
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    },

    // DELETE /api/artworks/:id
    delete: (req, res) => {
        try {
            const deleted = dataStore.deleteArtwork(req.params.id);
            
            if (!deleted) {
                return res.status(404).json({
                    success: false,
                    error: 'Artwork not found'
                });
            }
            
            res.json({
                success: true,
                message: 'Artwork deleted successfully'
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    }
};

module.exports = artworkController;
