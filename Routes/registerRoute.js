const express = require('express');
const router = express.Router();
const User = require('../models/User'); // Import User model

// GET /register - Show registration form 
router.get('/register', (req, res) => {
    res.render('register');
});

// POST /register - Handle registration logic 
router.post('/register', async (req, res) => {
    try {
        const { firstName, lastName, email, password } = req.body;
        
        // Create user based on User Schema 
        // Note: In a real project, you would hash the password here [cite: 22]
        const newUser = new User({ 
            firstName, 
            lastName, 
            email, 
            password, 
            role: 'user' // Default role is user [cite: 23, 27]
        });

        await newUser.save();
        res.redirect('/login');
    } catch (err) {
        console.log(err);
        res.redirect('/register');
    }
});
module.exports = router;