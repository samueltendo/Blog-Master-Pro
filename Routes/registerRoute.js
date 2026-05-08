const express = require('express');
const router = express.Router();
const User = require('../models/User'); // Import User model

// GET -registration form 
router.get('/register', (req, res) => {
    res.render('register');
});

// POST- Handle registration logic 
router.post('/register', async (req, res) => {
    try {
        const { firstName, lastName, email, password, role } = req.body;
        
        // Create user based on User Schema 
    
        const newUser = new User({ 
            firstName, 
            lastName, 
            email, 
            password, 
            role, 
        });

        await newUser.save();
        res.redirect('/login');
    } catch (err) {
        console.log(err);
        res.redirect('/register');
    }
});
module.exports = router;