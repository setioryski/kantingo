const express = require('express');
const router = express.Router();
const { getMenuItems, seedMenuItems } = require('../controllers/menuController');

// @route   GET api/menu
// @desc    Get all available menu items
router.get('/', getMenuItems);

// @route   POST api/menu/seed
// @desc    Seed the database with initial menu items (for testing)
router.post('/seed', seedMenuItems);

module.exports = router;