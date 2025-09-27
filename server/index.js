import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import jobRoutes from './routes/jobRoutes.js';
import applicationRoutes from './routes/applicationRoutes.js';
import authMiddleware from './middleware/authMiddleware.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/users', authMiddleware, userRoutes);
app.use('/api/applications', authMiddleware, applicationRoutes);

app.get('/', (req, res) => {
    res.send('Recruitment platform API is initializing...');
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});