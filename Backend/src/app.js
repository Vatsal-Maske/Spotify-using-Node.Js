const express = require('express');
const cookerParser = require('cookie-parser');
const path = require('path')
const authRoutes = require('./routes/auth.routes')
const musicRoutes = require('./routes/music.routes')
const app = express();

app.use(cookerParser());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')))

app.use("/api/auth",authRoutes);
app.use("/api/music",musicRoutes);

module.exports = app;