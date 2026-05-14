
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config();

const documentRoutes = require('./routes/documentRoutes');
const matchRoutes = require('./routes/matchRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/documents', documentRoutes);
app.use('/match', matchRoutes);

// MongoDB connection temporarily disabled
console.log('MongoDB skipped for local demo');

app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});
