/**
 * Location Routes
 */

const express = require('express');
const router = express.Router();
const locationController = require('../controllers/location.controller');

// GET /api/locations - Get all locations
router.get('/', locationController.getAll);

// GET /api/locations/:id - Get location by ID
router.get('/:id', locationController.getById);

// GET /api/locations/:id/placements - Get placements for a location
router.get('/:id/placements', locationController.getLocationPlacements);

// POST /api/locations - Create new location
router.post('/', locationController.create);

// PUT /api/locations/:id - Update location
router.put('/:id', locationController.update);

// DELETE /api/locations/:id - Delete location
router.delete('/:id', locationController.delete);

module.exports = router;
