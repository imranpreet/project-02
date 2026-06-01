const express = require('express');
const dotenv = require('dotenv');
const morgan = require('morgan');
const cors = require('cors');
const bodyParser = require('body-parser');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const appointmentRoutes = require('./routes/appointments');
const { errorHandler } = require('./middleware/errorHandler');
const { logger } = require('./middleware/logger');

dotenv.config();

const app = express();

// Connect DB
connectDB();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(logger);
if (process.env.NODE_ENV !== 'production') app.use(morgan('dev'));

// Routes
app.get('/', (req, res) => res.json({ message: 'Appointment Booking API' }));
app.use('/api/auth', authRoutes);
app.use('/api/appointments', appointmentRoutes);

// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
