const bcrypt = require('bcryptjs');
const passport = require('passport');
const db = require('../models');

const User = db.User;

function safeUser(user) {
    return { id: user.id, name: user.name, email: user.email }
}

exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: 'name, email, password are required' });
        }
        const existing = await User.findOne({ where: { email } });
        if (existing) {
            return res.status(409).json({ message: 'Email already in use' });
        }
        const salt = await bcrypt.genSalt(10);
        const hash = await bcrypt.hash(password, salt);

        const user = await User.create({ name, email, password: hash });
        return res.status(201).json({ message: 'Registered', user: safeUser(user)});
    } catch (e) {
        return res.status(500).json({ message: 'Server error', error: String(e) });
    }

};

exports.login = (req, res, next) => {
    passport.authenticate('local', (err, user, info) => {
        if(err) return res.status(500).json({ message: 'Auth error', error: String(err) });
        if(!user) return res.status(401).json({ message: info?.message || 'Unauthorized' });


        req.logIn(user, (loginErr) => {
            if (loginErr) return res.status(500).json({ message: 'Login error', error: String(loginErr) });
            return res.json({ message: 'Login success', user: safeUser(user) });
        });
    })(req, res, next);
};

exports.me = (req, res) => {
    if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
    return res.json({ user: safeUser(req.user) });

};


exports.logout = (req, res) => {
    req.logout(() => {
        req.session.destroy(() => {
            res.json({ message: 'Logged out' });
        });
    });
};