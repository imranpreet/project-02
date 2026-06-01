const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');

// POST /api/auth/register
router.post('/register', register);

// Informative GET handler for browser visits
router.get('/register', (req, res) => {
	res.status(405).json({ message: 'Method Not Allowed. Use POST /api/auth/register with JSON body {name,email,password}.' });
});

// POST /api/auth/login
router.post('/login', login);

// Informative GET handler for browser visits
router.get('/login', (req, res) => {
	res.status(405).json({ message: 'Method Not Allowed. Use POST /api/auth/login with JSON body {email,password}.' });
});

module.exports = router;
