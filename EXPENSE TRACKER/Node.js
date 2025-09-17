const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const connectMongo = require('./config/db_mongo');
const mysqlPool = require('./config/db_mysql');

const authRoutes = require('./routes/auth');
const expenseRoutes = require('./routes/expenses');

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Connect Databases
connectMongo();
mysqlPool.getConnection((err) => {
    if (err) console.error("MySQL connection failed:", err);
    else console.log("Connected to MySQL");
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/expenses', expenseRoutes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
