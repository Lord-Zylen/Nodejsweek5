// server.js
require("dotenv").config();
const express = require('express');
const mongoose = require('mongoose');
const userRoutes = require('./routes/userRoutes');

const app = express();
app.use(express.json());

// ✅ MongoDB connection
mongoose.connect(process.env.MONGO_URI).then(() => console.log('✅ MongoDB connected'))
.catch(err => console.error('❌ MongoDB connection error:', err));

app.use('/users', userRoutes);

app.listen(3000, () => console.log('✅ Server running on port 3000'));
