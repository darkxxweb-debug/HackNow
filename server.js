require('dotenv').config();
const express = require('express');
const path = require('path');
const connectDB = require('./config/db');

const downloadRoutes = require('./routes/download');
const toolsRoutes = require('./routes/tools');

const app = express();

connectDB();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Pages
app.get('/', (req, res) => res.render('index', { active: 'home' }));
app.get('/tools', (req, res) => res.render('tools', { active: 'tools' }));
app.get('/tools/add', (req, res) => res.render('add-tool', { active: 'add' }));
app.get('/history', (req, res) => res.render('history', { active: 'history' }));

// API
app.use(downloadRoutes);
app.use(toolsRoutes);

// 404
app.use((req, res) => {
  res.status(404).render('404', { active: '' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`WaveHub running on port ${PORT}`));
