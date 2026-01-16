const express = require('express');
const cors = require('cors');
const { NODE_ENV } = require('./config/env');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Routes Placeholder
app.get('/', (req, res) => {
    res.send('QuickClean API is running...');
});

// Auth Routes
app.use('/api/auth', require('./routes/auth.routes'));

// Error Handling Middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send({ message: 'Server Error', error: err.message });
});

module.exports = app;
