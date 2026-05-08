const express = require('express');
const mongoose = require('mongoose');
const passport = require('passport');
const session = require('express-session');
const flash = require('connect-flash');
const LocalStrategy = require('passport-local').Strategy;
const User = require('./models/User'); // Path to your User model [cite: 18]

const app = express();

// 1. Database Connection [cite: 12]
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost/blog_master_pro')
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log(err));

// 2. Middlewares
app.set('view engine', 'pug'); // Set Pug as frontend [cite: 14]
app.use(express.urlencoded({ extended: false })); // To parse form data

// imported routes
const indexRoutes = require('./Routes/indexRoute');
const registerRoute = require('./Routes/registerRoute');

// 3. Session and Flash Messages (Bonus Challenge) 
app.use(session({
    secret: process.env.SESSION_SECRET || 'BlogMasterProSecret', // Use env variable in production
    resave: false,
    saveUninitialized: true
}));
app.use(flash());

// 4. Passport Setup [cite: 13]
app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy({ usernameField: 'email' }, async (email, password, done) => {
    const user = await User.findOne({ email });
    if (!user) return done(null, false, { message: 'Email not registered' });
    
    // In a real app, use bcrypt to compare hashed passwords [cite: 22]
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
    res.locals.user = req.user || null; // Allows Pug to see the user 
    next();
});

// 6. Routes 
app.use('/', indexRoutes); // Home and general routes
app.use('/register', registerRoute); // Registration routes

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));