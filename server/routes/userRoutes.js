import express from 'express';
import db from '../db.js';
const router = express.Router();

router.get('/profile', async (req, res) => {
    try {
        const { rows } = await db.query(
            'SELECT id, name, email, role, dob, place, experience_years, experience_months FROM users WHERE id = $1',
            [req.user.id]
        );
        if (rows.length === 0) return res.status(404).json({ message: 'User not found.' });
        res.json(rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

export default router;