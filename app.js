const express = require('express');
const session = require('express-session');// експрес сесія потрібна для збереження сесій користувачів
const passport = require('passport');// підключення пасспорт для аутентифікації

require('dotenv').config();// підключення dotenv для роботи з змінними оточення

const app = express();

app.use(express.json());// для парсингу json
app.use(express.urlencoded({ extended: false }));// false для парсингу форм, true для складніших об'єктів

app.use(session({
    secret: process.env.SESSION_SECRET || 'change_me',
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        // secure: true, // Встановіть це в true, якщо використовуєте HTTPS
    }

}));

app.use(passport.initialize());
app.use(passport.session());
require('./config/passport')(passport);// підключення конфігурації пасспорт

// Routes

app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/expenses', require('./routes/expense.routes'));

app.get('/api/health', (req, res) => res.json({ ok: true }));

app.use((req, res) => res.status(404).json({ message: 'Not Found' }));

const port = Number(process.env.PORT || 3000);
app.listen(port, () => console.log(`Server running on port ${port}`));