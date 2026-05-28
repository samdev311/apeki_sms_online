const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Inzira (Routes) zikoreshwa muli Authentication
router.post('/register', authController.register);
router.post('/login', authController.login);

module.exports = router;