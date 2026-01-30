import mongoose from 'mongoose';

const assetSchema = new mongoose.Schema({
    projectId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Project',
        required: true
    },
    assetName: {
        type: String,
        required: true,
        trim: true
    },
    assetType: {
        type: String,
        required: true,
        trim: true
    },
    condition: {
        type: String,
        enum: ['Excellent', 'Good', 'Fair', 'Poor', 'Critical'],
        default: 'Good',
        required: true
    },
    lastInspected: {
        type: Date,
        required: true
    }
}, {
    timestamps: true
});

const Asset = mongoose.model('Asset', assetSchema);

export default Asset;
