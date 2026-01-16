import Request from '../models/Request.js';
import { calculatePrice } from '../services/pricingService.js';

// Create a new service request
export const createRequest = async (req, res) => {
    try {
        const { userId, wasteType, quantity, urgency, location } = req.body;

        // Dynamic pricing logic based on synopsis objectives
        const estimatedPrice = calculatePrice(wasteType, quantity, urgency);

        const newRequest = new Request({
            userId,
            wasteType,
            quantity,
            urgency,
            location,
            estimatedPrice
        });

        const savedRequest = await newRequest.save();
        res.status(201).json({ success: true, data: savedRequest });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// Get all requests (for Admin/Worker)
export const getAllRequests = async (req, res) => {
    try {
        const requests = await Request.find().sort({ createdAt: -1 });
        res.status(200).json({ success: true, data: requests });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
