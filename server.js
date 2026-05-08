const express = require('express');
const mongoose = require('mongoose');
const passport = require('passport');
const session = require('express-session');
const flash = require('connect-flash');
const LocalStrategy = require('passport-local').Strategy;
const User = require('./models/User'); // Path to my User model 

const app = express();

// 1. Database Connection 
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost/blog_master_pro')
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log(err));

// 2. Middlewares
app.set('view engine', 'pug'); // Set Pug as frontend 
app.use(express.urlencoded({ extended: false })); // To parse form data

// imported routes
const indexRoutes = require('./Routes/indexRoute');
const registerRoute = require('./Routes/registerRoute');

// 3. Session and Flash Messages (Bonus Challenge) 
app.use(session({
    secret: process.env.SESSION_SECRET || 'BlogMasterProSecret', 
    resave: false,
    saveUninitialized: true
}));
app.use(flash());

// 4. Passport Setup 
app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy({ usernameField: 'email' }, async (email, password, done) => {
    const user = await User.findOne({ email });
    if (!user) return done(null, false, { message: 'Email not registered' });
    
    // hash and salt
    if (user.password !== password) return done(null, false, { message: 'Password incorrect' });
    
    return done(null, user);
}));

passport.serializeUser((user, done) => done(null, user.id));
passport.deserializeUser(async (id, done) => {
    const user = await User.findById(id);
    done(null, user);
});

// 5. Global Variables (For Flash Messages and User context)
app.use((req, res, next) => {
    res.locals.success_msg = req.flash('success_msg');
    res.locals.error_msg = req.flash('error_msg');
    res.locals.error = req.flash('error');
    res.locals.user = req.user || null; // 
    next();
});

// 6. Routes 
app.use('/', indexRoutes); // Home and general routes
app.use('/register', registerRoute); // Registration routes

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));