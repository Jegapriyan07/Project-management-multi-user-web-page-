import express from 'express';
import Project from '../models/Project.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

// Get all projects (filtered by role)
router.get('/', authenticate, async (req, res) => {
    try {
        let projects;

        if (req.user.role === 'ADMIN') {
            // Admin sees all projects
            projects = await Project.find()
                .populate('organizationId')
                .sort({ createdAt: -1 });
        } else {
            // Manager sees only assigned projects
            projects = await Project.find({
                _id: { $in: req.user.assignedProjects }
            })
                .populate('organizationId')
                .sort({ createdAt: -1 });
        }

        res.json(projects);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Get single project
router.get('/:id', authenticate, async (req, res) => {
    try {
        const project = await Project.findById(req.params.id)
            .populate('organizationId');

        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }

        // Check if manager has access to this project
        if (req.user.role === 'MANAGER' &&
            !req.user.assignedProjects.includes(project._id.toString())) {
            return res.status(403).json({ message: 'Access denied to this project' });
        }

        res.json(project);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Create project (ADMIN only)
router.post('/', authenticate, authorize('ADMIN'), async (req, res) => {
    try {
        const { organizationId, projectName, projectType, status, startDate, endDate, description } = req.body;

        const project = new Project({
            organizationId,
            projectName,
            projectType,
            status,
            startDate,
            endDate,
            description
        });

        await project.save();
        await project.populate('organizationId');

        res.status(201).json(project);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Update project
router.put('/:id', authenticate, async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);

        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }

        // Managers can only update status of assigned projects
        if (req.user.role === 'MANAGER') {
            if (!req.user.assignedProjects.includes(project._id.toString())) {
                return res.status(403).json({ message: 'Access denied to this project' });
            }
            // Only allow status update for managers
            project.status = req.body.status || project.status;
        } else {
            // Admins can update all fields
            Object.assign(project, req.body);
        }

        await project.save();
        await project.populate('organizationId');

        res.json(project);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

export default router;
