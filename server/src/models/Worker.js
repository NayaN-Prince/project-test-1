const mongoose = require('mongoose');

const workerSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    vehicleType: { type: String, required: true },
    vehicleNumber: { type: String, required: true },
    availability: { type: Boolean, default: true },
    currentLocation: {
        lat: Number,
        lng: Number
    },
    rating: { type: Number, default: 0 }
});

module.exports = mongoose.model('Worker', workerSchema);
