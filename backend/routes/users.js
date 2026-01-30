import express from 'express';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

// Get all users (ADMIN only)
router.get('/', authenticate, authorize('ADMIN'), async (req, res) => {
    try {
        const users = await User.find()
            .select('-password')
            .populate('organizationId')
            .populate('assignedProjects')
            .sort({ createdAt: -1 });

        res.json(users);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Create user (ADMIN only)
router.post('/', authenticate, authorize('ADMIN'), async (req, res) => {
    try {
        const { name, email, password, role, organizationId, assignedProjects } = req.body;

        // Check if user exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({
            name,
            email,
            password: hashedPassword,
            role,
            organizationId,
            assignedProjects: assignedProjects || []
        });

        await user.save();

        const userResponse = await User.findById(user._id)
            .select('-password')
            .populate('organizationId')
            .populate('assignedProjects');

        res.status(201).json(userResponse);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Update user (ADMIN only)
router.put('/:id', authenticate, authorize('ADMIN'), async (req, res) => {
    try {
        const { assignedProjects, role, organizationId } = req.body;

        const updateData = {};
        if (assignedProjects !== undefined) updateData.assignedProjects = assignedProjects;
        if (role) updateData.role = role;
        if (organizationId) updateData.organizationId = organizationId;

        const user = await User.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true, runValidators: true }
        )
            .select('-password')
            .populate('organizationId')
            .populate('assignedProjects');

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json(user);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

export default router;
