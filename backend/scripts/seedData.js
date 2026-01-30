import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Organization from '../models/Organization.js';
import Project from '../models/Project.js';
import Asset from '../models/Asset.js';
import ProgressUpdate from '../models/ProgressUpdate.js';

dotenv.config();

const seedData = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // Clear existing data
        await User.deleteMany({});
        await Organization.deleteMany({});
        await Project.deleteMany({});
        await Asset.deleteMany({});
        await ProgressUpdate.deleteMany({});
        console.log('🗑️  Cleared existing data');

        // Create Organizations
        const organizations = await Organization.insertMany([
            {
                name: 'Global Infrastructure Corp',
                sector: 'Construction',
                location: 'New York, USA'
            },
            {
                name: 'Smart Energy Solutions',
                sector: 'Energy',
                location: 'Berlin, Germany'
            },
            {
                name: 'Advanced Manufacturing Inc',
                sector: 'Manufacturing',
                location: 'Tokyo, Japan'
            },
            {
                name: 'Metro Transit Authority',
                sector: 'Transportation',
                location: 'London, UK'
            }
        ]);
        console.log('🏢 Created organizations');

        // Create Projects
        const projects = await Project.insertMany([
            {
                organizationId: organizations[0]._id,
                projectName: 'Smart City Infrastructure',
                projectType: 'Infrastructure',
                status: 'In Progress',
                startDate: new Date('2024-01-15'),
                endDate: new Date('2026-12-31'),
                description: 'Building next-generation smart city infrastructure with IoT integration'
            },
            {
                organizationId: organizations[1]._id,
                projectName: 'Solar Farm Development',
                projectType: 'Innovation',
                status: 'In Progress',
                startDate: new Date('2024-03-01'),
                endDate: new Date('2025-08-30'),
                description: 'Large-scale solar energy project to power 50,000 homes'
            },
            {
                organizationId: organizations[2]._id,
                projectName: 'Factory Automation Upgrade',
                projectType: 'Modernization',
                status: 'Planning',
                startDate: new Date('2024-06-01'),
                description: 'Upgrading production lines with AI-powered automation'
            },
            {
                organizationId: organizations[3]._id,
                projectName: 'Metro Line Extension',
                projectType: 'Infrastructure',
                status: 'In Progress',
                startDate: new Date('2023-09-01'),
                endDate: new Date('2026-03-31'),
                description: 'Extending metro coverage to suburban areas'
            },
            {
                organizationId: organizations[0]._id,
                projectName: 'Bridge Renovation Project',
                projectType: 'Infrastructure',
                status: 'Completed',
                startDate: new Date('2023-01-10'),
                endDate: new Date('2023-11-20'),
                description: 'Renovation of historic bridge with modern safety features'
            },
            {
                organizationId: organizations[1]._id,
                projectName: 'Wind Turbine Installation',
                projectType: 'Innovation',
                status: 'On Hold',
                startDate: new Date('2024-02-15'),
                description: 'Installation of offshore wind turbines - pending environmental clearance'
            }
        ]);
        console.log('📋 Created projects');

        // Create Users
        const hashedPassword = await bcrypt.hash('admin123', 10);
        const hashedPasswordManager = await bcrypt.hash('manager123', 10);

        const admin = await User.create({
            name: 'Admin User',
            email: 'admin@example.com',
            password: hashedPassword,
            role: 'ADMIN',
            organizationId: organizations[0]._id,
            assignedProjects: [] // Admin has access to all
        });

        const manager = await User.create({
            name: 'Project Manager',
            email: 'manager@example.com',
            password: hashedPasswordManager,
            role: 'MANAGER',
            organizationId: organizations[0]._id,
            assignedProjects: [projects[0]._id, projects[3]._id] // Assigned to specific projects
        });

        console.log('👥 Created users');

        // Create Assets
        await Asset.insertMany([
            // Smart City Infrastructure assets
            {
                projectId: projects[0]._id,
                assetName: 'IoT Sensor Network',
                assetType: 'Equipment',
                condition: 'Excellent',
                lastInspected: new Date('2024-01-20')
            },
            {
                projectId: projects[0]._id,
                assetName: 'Traffic Management System',
                assetType: 'Software',
                condition: 'Good',
                lastInspected: new Date('2024-01-18')
            },
            {
                projectId: projects[0]._id,
                assetName: 'Street Lighting Infrastructure',
                assetType: 'Infrastructure',
                condition: 'Good',
                lastInspected: new Date('2024-01-15')
            },
            // Solar Farm assets
            {
                projectId: projects[1]._id,
                assetName: 'Solar Panels Array A',
                assetType: 'Equipment',
                condition: 'Excellent',
                lastInspected: new Date('2024-01-22')
            },
            {
                projectId: projects[1]._id,
                assetName: 'Power Inverters',
                assetType: 'Equipment',
                condition: 'Good',
                lastInspected: new Date('2024-01-21')
            },
            {
                projectId: projects[1]._id,
                assetName: 'Battery Storage System',
                assetType: 'Infrastructure',
                condition: 'Fair',
                lastInspected: new Date('2024-01-10')
            },
            // Factory Automation assets
            {
                projectId: projects[2]._id,
                assetName: 'Robotic Assembly Line',
                assetType: 'Machinery',
                condition: 'Good',
                lastInspected: new Date('2024-01-19')
            },
            {
                projectId: projects[2]._id,
                assetName: 'AI Quality Control System',
                assetType: 'Software',
                condition: 'Excellent',
                lastInspected: new Date('2024-01-25')
            },
            // Metro Line assets
            {
                projectId: projects[3]._id,
                assetName: 'Tunnel Boring Machine',
                assetType: 'Machinery',
                condition: 'Fair',
                lastInspected: new Date('2024-01-12')
            },
            {
                projectId: projects[3]._id,
                assetName: 'Rail Tracks',
                assetType: 'Infrastructure',
                condition: 'Good',
                lastInspected: new Date('2024-01-16')
            },
            {
                projectId: projects[3]._id,
                assetName: 'Signaling System',
                assetType: 'Equipment',
                condition: 'Poor',
                lastInspected: new Date('2024-01-05')
            },
            // Bridge Renovation assets
            {
                projectId: projects[4]._id,
                assetName: 'Structural Support Beams',
                assetType: 'Infrastructure',
                condition: 'Excellent',
                lastInspected: new Date('2023-11-15')
            },
            {
                projectId: projects[4]._id,
                assetName: 'Safety Barriers',
                assetType: 'Equipment',
                condition: 'Excellent',
                lastInspected: new Date('2023-11-18')
            },
            // Wind Turbine assets
            {
                projectId: projects[5]._id,
                assetName: 'Offshore Platform',
                assetType: 'Infrastructure',
                condition: 'Critical',
                lastInspected: new Date('2023-12-20')
            }
        ]);
        console.log('🔧 Created assets');

        // Create Progress Updates
        await ProgressUpdate.insertMany([
            // Smart City Infrastructure updates
            {
                projectId: projects[0]._id,
                updatedBy: manager._id,
                progressPercentage: 45,
                remarks: 'IoT sensor deployment completed in downtown area. Traffic management system integration ongoing.',
                createdAt: new Date('2024-01-20')
            },
            {
                projectId: projects[0]._id,
                updatedBy: manager._id,
                progressPercentage: 60,
                remarks: 'Street lighting upgrade completed. Smart parking system being tested.',
                createdAt: new Date('2024-01-25')
            },
            // Solar Farm updates
            {
                projectId: projects[1]._id,
                updatedBy: admin._id,
                progressPercentage: 70,
                remarks: 'All solar panels installed. Power inverter setup in progress.',
                createdAt: new Date('2024-01-18')
            },
            {
                projectId: projects[1]._id,
                updatedBy: admin._id,
                progressPercentage: 85,
                remarks: 'Battery storage system connected. Final testing phase initiated.',
                createdAt: new Date('2024-01-23')
            },
            // Metro Line updates
            {
                projectId: projects[3]._id,
                updatedBy: manager._id,
                progressPercentage: 55,
                remarks: 'Tunnel excavation 80% complete. Rail installation started.',
                createdAt: new Date('2024-01-15')
            },
            {
                projectId: projects[3]._id,
                updatedBy: manager._id,
                progressPercentage: 62,
                remarks: 'Station construction progressing. Signaling system upgrade needed.',
                createdAt: new Date('2024-01-22')
            },
            // Bridge Renovation (completed)
            {
                projectId: projects[4]._id,
                updatedBy: admin._id,
                progressPercentage: 100,
                remarks: 'Project completed successfully. All safety inspections passed.',
                createdAt: new Date('2023-11-20')
            }
        ]);
        console.log('📊 Created progress updates');

        console.log('\n✨ Database seeded successfully!\n');
        console.log('📧 Test Credentials:');
        console.log('   Admin: admin@example.com / admin123');
        console.log('   Manager: manager@example.com / manager123\n');

        await mongoose.connection.close();
        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
};

seedData();
