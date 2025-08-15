require('dotenv').config();
require('express-async-errors'); // handle async errors
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorMiddleware');

const authRoutes = require('./routes/auth');
const customerRoutes = require('./routes/customers');
const caseRoutes = require('./routes/cases');

const app = express();

const PORT = process.env.PORT || 5000;

(async () => {
  try {
    await connectDB(process.env.MONGO_URI);
  } catch (err) {
    console.error('DB connect failed', err);
  }
})();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// routes
app.use('/api/auth', authRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/cases', caseRoutes);

// health
app.get('/health', (req, res) => res.json({ status: 'ok', time: new Date().toISOString() }));

// error handler (last)
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
