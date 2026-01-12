/**
 * Artwork Routes
 */

const express = require('express');
const router = express.Router();
const artworkController = require('../controllers/artwork.controller');

// GET /api/artworks - Get all artworks
router.get('/', artworkController.getAll);

// GET /api/artworks/:id - Get artwork by ID
router.get('/:id', artworkController.getById);

// POST /api/artworks - Create new artwork
router.post('/', artworkController.create);

// PUT /api/artworks/:id - Update artwork
router.put('/:id', artworkController.update);

// DELETE /api/artworks/:id - Delete artwork
router.delete('/:id', artworkController.delete);

module.exports = router;
