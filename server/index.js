import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// REPLACE app.get('/') with this block
app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
    res.send('Recruitment platform API is initializing...');
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});