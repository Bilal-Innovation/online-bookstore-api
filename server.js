require('dotenv').config();
const express = require('express');
const booksRoutes = require('./routes/books');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');


const connectDB = require('./config/db');

const app = express();

connectDB();

app.use(logger);
app.use(express.json());
app.use('/api/books', booksRoutes);
app.use(express.static('public'));
app.use(errorHandler);


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});