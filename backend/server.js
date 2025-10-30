require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const expensesRouter = require('./routes/expenses');
const authRouter = require('./routes/auth');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/expense-tracker';

if (!process.env.JWT_SECRET) {
  console.warn('Warning: JWT_SECRET not set in .env');
}

connectDB(MONGO_URI);

app.use('/api/auth', authRouter);
app.use('/api/expenses', expensesRouter);

app.get('/', (req, res) => res.send('Expense Tracker API'));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
