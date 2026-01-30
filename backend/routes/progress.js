import express from 'express';
import ProgressUpdate from '../models/ProgressUpdate.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// Get progress updates for a project
router.get('/:projectId', authenticate, async (req, res) => {
    try {
        const updates = await ProgressUpdate.find({
            projectId: req.params.projectId
        })
            .populate('updatedBy', 'name email')
            .sort({ createdAt: -1 });

        res.json(updates);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Create progress update
router.post('/', authenticate, async (req, res) => {
    try {
        const { projectId, progressPercentage, remarks } = req.body;

        const update = new ProgressUpdate({
            projectId,
            updatedBy: req.userId,
            progressPercentage,
            remarks
        });

        await update.save();
        await update.populate('updatedBy', 'name email');

        res.status(201).json(update);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

export default router;
