/**
 * Placement Routes
 */

const express = require('express');
const router = express.Router();
const placementController = require('../controllers/placement.controller');

// GET /api/placements - Get all placements
router.get('/', placementController.getAll);

// GET /api/placements/active - Get active placements only
router.get('/active', placementController.getActive);

// GET /api/placements/:id - Get placement by ID
router.get('/:id', placementController.getById);

// POST /api/placements - Create new placement
router.post('/', placementController.create);

// PUT /api/placements/:id - Update placement
router.put('/:id', placementController.update);

// PATCH /api/placements/:id/toggle - Toggle placement active status
router.patch('/:id/toggle', placementController.toggleActive);

// DELETE /api/placements/:id - Delete placement
router.delete('/:id', placementController.delete);

module.exports = router;
