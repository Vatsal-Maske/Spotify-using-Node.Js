const express = require('express');
const cookerParser = require('cookie-parser');
const authRoutes = require('./routes/auth.routes')

const musicRoutes = require('./routes/music.routes')
const app = express();

app.use(cookerParser());
app.use(express.json());


app.use("/api/auth",authRoutes);
app.use("/api/music",musicRoutes);

module.exports = app;