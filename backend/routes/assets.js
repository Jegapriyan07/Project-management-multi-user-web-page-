import express from 'express';
import Asset from '../models/Asset.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// Get assets (optionally filtered by project)
router.get('/', authenticate, async (req, res) => {
    try {
        const { projectId } = req.query;

        const filter = projectId ? { projectId } : {};
        const assets = await Asset.find(filter)
            .populate('projectId')
            .sort({ createdAt: -1 });

        res.json(assets);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Get single asset
router.get('/:id', authenticate, async (req, res) => {
    try {
        const asset = await Asset.findById(req.params.id).populate('projectId');

        if (!asset) {
            return res.status(404).json({ message: 'Asset not found' });
        }

        res.json(asset);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Create asset
router.post('/', authenticate, async (req, res) => {
    try {
        const { projectId, assetName, assetType, condition, lastInspected } = req.body;

        const asset = new Asset({
            projectId,
            assetName,
            assetType,
            condition,
            lastInspected
        });

        await asset.save();
        await asset.populate('projectId');

        res.status(201).json(asset);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Update asset
router.put('/:id', authenticate, async (req, res) => {
    try {
        const asset = await Asset.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        ).populate('projectId');

        if (!asset) {
            return res.status(404).json({ message: 'Asset not found' });
        }

        res.json(asset);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

export default router;
