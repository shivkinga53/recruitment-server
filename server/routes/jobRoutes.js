import express from 'express';
import db from '../db.js';
const router = express.Router();

// Middleware to check if user is a recruiter
const isRecruiter = (req, res, next) => {
    if (req.user.role !== 'recruiter') {
        return res.status(403).json({ message: 'Access denied. Recruiters only.' });
    }
    next();
};

// POST /api/jobs - Create a new job
router.post('/', isRecruiter, async (req, res) => {
    const { company, role, experienceNeeded, description, location, workModel, industry, skills } = req.body;
    try {
        const { rows } = await db.query(
            'INSERT INTO jobs (recruiter_id, company, role, experience_needed, description, location, work_model, industry, skills) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *',
            [req.user.id, company, role, experienceNeeded, description, location, workModel, industry, skills]
        );
        res.status(201).json(rows[0]);
    } catch (err) { res.status(500).json({ message: 'Server error' }); }
});

// GET /api/jobs/my-postings - Get all jobs posted by the logged-in recruiter
router.get('/my-postings', isRecruiter, async (req, res) => {
    try {
        const { rows } = await db.query('SELECT * FROM jobs WHERE recruiter_id = $1 ORDER BY created_at DESC', [req.user.id]);
        res.json(rows);
    } catch (err) { res.status(500).json({ message: 'Server error' }); }
});

// PUT /api/jobs/:id - Update a job posting
router.put('/:id', isRecruiter, async (req, res) => {
    const { company, role, experienceNeeded, description, location, workModel, industry, skills } = req.body;
    try {
        const { rows } = await db.query(
            'UPDATE jobs SET company = $1, role = $2, experience_needed = $3, description = $4, location = $5, work_model = $6, industry = $7, skills = $8, updated_at = NOW() WHERE id = $9 AND recruiter_id = $10 RETURNING *',
            [company, role, experienceNeeded, description, location, workModel, industry, skills, req.params.id, req.user.id]
        );
        if (rows.length === 0) return res.status(404).json({ message: 'Job not found or you are not the owner.' });
        res.json(rows[0]);
    } catch (err) { res.status(500).json({ message: 'Server error' }); }
});

// DELETE /api/jobs/:id - Delete a job posting
router.delete('/:id', isRecruiter, async (req, res) => {
    try {
        const result = await db.query('DELETE FROM jobs WHERE id = $1 AND recruiter_id = $2', [req.params.id, req.user.id]);
        if (result.rowCount === 0) return res.status(404).json({ message: 'Job not found or you are not the owner.' });
        res.json({ message: 'Job deleted successfully.' });
    } catch (err) { res.status(500).json({ message: 'Server error' }); }
});

export default router;