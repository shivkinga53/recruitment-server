import express from 'express';
import db from '../db.js';
const router = express.Router();

// --- APPLICANT ROUTES ---

// POST /api/applications/:jobId - Apply for a job
router.post('/:jobId', async (req, res) => {
    if (req.user.role !== 'applicant') {
        return res.status(403).json({ message: 'Only applicants can apply for jobs.' });
    }
    try {
        // Check if already applied
        const alreadyApplied = await db.query('SELECT id FROM applications WHERE applicant_id = $1 AND job_id = $2', [req.user.id, req.params.jobId]);
        if (alreadyApplied.rows.length > 0) {
            return res.status(409).json({ message: 'You have already applied for this job.' });
        }
        
        const { rows } = await db.query(
            'INSERT INTO applications (applicant_id, job_id) VALUES ($1, $2) RETURNING *',
            [req.user.id, req.params.jobId]
        );
        res.status(201).json({ message: 'Application successful!', application: rows[0] });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Server error while applying.' });
    }
});

// GET /api/applications/my-applications - Get all jobs an applicant has applied for
router.get('/my-applications', async (req, res) => {
    if (req.user.role !== 'applicant') {
        return res.status(403).json({ message: 'Access denied.' });
    }
    try {
        const { rows } = await db.query(`
            SELECT j.id, j.company, j.role, j.location, j.work_model, a.applied_at
            FROM applications a
            JOIN jobs j ON a.job_id = j.id
            WHERE a.applicant_id = $1
            ORDER BY a.applied_at DESC
        `, [req.user.id]);
        res.json(rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Server error.' });
    }
});


// --- RECRUITER ROUTE ---

// GET /api/applications/received - Get all applicants for a recruiter's jobs
router.get('/received', async (req, res) => {
    if (req.user.role !== 'recruiter') {
        return res.status(403).json({ message: 'Access denied.' });
    }
    try {
        const { rows } = await db.query(`
            SELECT
                a.id as application_id,
                u.name as applicant_name,
                u.email as applicant_email,
                u.experience_years,
                u.experience_months,
                j.role as job_role,
                j.company as company_name,
                a.applied_at
            FROM applications a
            JOIN users u ON a.applicant_id = u.id
            JOIN jobs j ON a.job_id = j.id
            WHERE j.recruiter_id = $1
            ORDER BY a.applied_at DESC
        `, [req.user.id]);
        res.json(rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Server error.' });
    }
});

export default router;