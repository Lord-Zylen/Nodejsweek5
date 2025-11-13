// routes/userRoutes.js
const express = require('express');
const router = express.Router();
const { addUser, getUsers } = require('../controllers/usercontrollers');


// Add user route
router.post('/', addUser);

// Get users route
router.get('/', getUsers);

// Export router correctly
module.exports = router;
