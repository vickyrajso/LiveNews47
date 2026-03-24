const express = require('express');
const mysql = require('mysql2');
const path = require('path');

const app = express();
const PORT = 3000;

// Database connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',  // Agar MySQL password hai toh yahan daalo
    database: 'livenews47'
});

db.connect((err) => {
    if (err) {
        console.error('Database connection failed:', err);
        console.log('Please make sure MySQL is installed and running');
        console.log('Create database: CREATE DATABASE livenews47;');
    } else {
        console.log('Connected to MySQL database');
    }
});

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// API Routes
app.get('/api/news', (req, res) => {
    db.query('SELECT * FROM news ORDER BY published_at DESC LIMIT 10', (err, results) => {
        if (err) {
            res.json({ news: [] });
        } else {
            res.json({ news: results });
        }
    });
});

// Serve HTML
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});