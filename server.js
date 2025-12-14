import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';


import userRoutes from './routes/user.js';
import withdrawRoutes from './routes/withdraw.js';


dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());


// MongoDB Connect
mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log('MongoDB connected'))
.catch(err => console.log('MongoDB connection error:', err));


// Routes
app.use('/api/users', userRoutes);
app.use('/api/withdraw', withdrawRoutes);


app.get('/', (req, res) => res.send('Backend running'));


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));