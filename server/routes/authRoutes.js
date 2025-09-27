import express from 'express';
import bcrypt from 'bcryptjs';
import db from '../db.js';

const router = express.Router();

router.post('/register', async (req, res) => {
    const { name, email, password, role, dob, place, experienceYears, experienceMonths } = req.body;

    if (!name || !email || !password || !role) {
        return res.status(400).json({ message: 'Name, email, password, and role are required.' });
    }
    if (role !== 'recruiter' && role !== 'applicant') {
        return res.status(400).json({ message: 'Invalid role specified.' });
    }

    try {
        const userCheck = await db.query('SELECT * FROM users WHERE email = $1', [email]);
        if (userCheck.rows.length > 0) {
            return res.status(409).json({ message: 'An account with this email already exists.' });
        }

        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);
        
        const query = `
            INSERT INTO users (name, email, password_hash, role, dob, place, experience_years, experience_months)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        `;
        const values = [name, email, passwordHash, role, dob || null, place || null, experienceYears || null, experienceMonths || null];
        
        await db.query(query, values);

        res.status(201).json({ message: 'User registered successfully!' });

    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Server error during registration.' });
    }
});

export default router;