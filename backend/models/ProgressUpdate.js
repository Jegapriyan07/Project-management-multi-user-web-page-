import mongoose from 'mongoose';

const progressUpdateSchema = new mongoose.Schema({
    projectId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Project',
        required: true
    },
    updatedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    progressPercentage: {
        type: Number,
        required: true,
        min: 0,
        max: 100
    },
    remarks: {
        type: String,
        required: true,
        trim: true
    }
}, {
    timestamps: true
});

const ProgressUpdate = mongoose.model('ProgressUpdate', progressUpdateSchema);

export default ProgressUpdate;
