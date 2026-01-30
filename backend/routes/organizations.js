import express from 'express';
import Organization from '../models/Organization.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

// Get all organizations
router.get('/', authenticate, async (req, res) => {
    try {
        const organizations = await Organization.find().sort({ createdAt: -1 });
        res.json(organizations);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Get single organization
router.get('/:id', authenticate, async (req, res) => {
    try {
        const organization = await Organization.findById(req.params.id);
        if (!organization) {
            return res.status(404).json({ message: 'Organization not found' });
        }
        res.json(organization);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Create organization (ADMIN only)
router.post('/', authenticate, authorize('ADMIN'), async (req, res) => {
    try {
        const { name, sector, location } = req.body;

        const organization = new Organization({
            name,
            sector,
            location
        });

        await organization.save();
        res.status(201).json(organization);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

export default router;
