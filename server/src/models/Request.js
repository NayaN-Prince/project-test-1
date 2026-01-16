import mongoose from 'mongoose';

const RequestSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    wasteType: {
        type: String,
        enum: ['Bio-degradable', 'Recyclable', 'Hazardous', 'E-waste', 'Construction'],
        required: true
    },
    quantity: {
        type: Number, // in kg or bags
        required: true
    },
    urgency: {
        type: String,
        enum: ['Standard', 'Urgent', 'Emergency'], // Affects pricing
        default: 'Standard'
    },
    location: {
        address: { type: String, required: true },
        latitude: { type: Number },
        longitude: { type: Number }
    },
    status: {
        type: String,
        enum: ['Pending', 'Accepted', 'In Progress', 'Completed', 'Cancelled'],
        default: 'Pending'
    },
    estimatedPrice: {
        type: Number,
        required: true
    },
    workerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Worker'
    },
    scheduledDate: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });

export default mongoose.model('Request', RequestSchema);
