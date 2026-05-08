const express = require('express');
const router = express.Router();
const Blog = require('../models/Blog');
const User = require('../models/User');
const passport = require('passport');

// Auth Middleware (Bonus Challenge) [cite: 32]
const ensureAuth = (req, res, next) => req.isAuthenticated() ? next() : res.redirect('/login');
const isAdmin = (req, res, next) => (req.user && req.user.role === 'admin') ? next() : res.send('Unauthorized');

// PUBLIC ROUTES 
router.get('/', (req, res) => {
    res.redirect('/login');
});
router.get('/register', (req, res) => res.render('register'));
router.post('/register', async (req, res) => {
    const { firstName, lastName, email, password } = req.body; // [cite: 19, 20, 21]
    const newUser = new User({ firstName, lastName, email, password, role: 'user' });
    await newUser.save();
    res.redirect('/login');
});

router.get('/login', (req, res) => res.render('login'));
router.post('/login', passport.authenticate('local', {
    successRedirect: '/dashboard',
    failureRedirect: '/login',
    failureFlash: true // 
}));

// PRIVATE ROUTES 
router.get('/dashboard', ensureAuth, async (req, res) => {
    const blogs = await Blog.find().populate('author'); // [cite: 7, 28]
    res.render('dashboard', { blogs, user: req.user });
});

router.post('/blogs/add', ensureAuth, async (req, res) => {
    const { title, description } = req.body; // [cite: 25, 26]
    const newBlog = new Blog({ title, description, author: req.user._id });
    await newBlog.save();
    res.redirect('/dashboard');
});

// Admin Only Routes 
router.post('/blogs/edit/:id', isAdmin, async (req, res) => {
    await Blog.findByIdAndUpdate(req.params.id, { approveStatus: 'approved' }); // [cite: 8, 27]
    res.redirect('/dashboard');
});

router.post('/blogs/delete/:id', isAdmin, async (req, res) => {
    await Blog.findByIdAndDelete(req.params.id); // [cite: 9]
    res.redirect('/dashboard');
});

module.exports = router;