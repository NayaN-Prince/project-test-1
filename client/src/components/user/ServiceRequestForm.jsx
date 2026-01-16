import React, { useState } from 'react';
import PriceEstimator from './PriceEstimator';
import { MapPin, Truck } from 'lucide-react';

const ServiceRequestForm = () => {
    const [formData, setFormData] = useState({
        wasteType: 'Bio-degradable',
        quantity: 1,
        urgency: 'Standard',
        address: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log('Submitting Request:', formData);
        // API call to backend would go here
        alert('Service Request Submitted!');
    };

    return (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md">
            <div className="flex items-center gap-2 mb-6 text-green-600">
                <Truck className="w-8 h-8" />
                <h2 className="text-2xl font-bold">Request Waste Pickup</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Waste Type */}
                <div>
                    <label className="block text-sm font-medium text-gray-700">Waste Type</label>
                    <select
                        name="wasteType"
                        value={formData.wasteType}
                        onChange={handleChange}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 p-2 border"
                    >
                        <option>Bio-degradable</option>
                        <option>Recyclable</option>
                        <option>Hazardous</option>
                        <option>E-waste</option>
                        <option>Construction</option>
                    </select>
                </div>

                {/* Quantity */}
                <div>
                    <label className="block text-sm font-medium text-gray-700">Estimated Quantity (kg)</label>
                    <input
                        type="number"
                        name="quantity"
                        min="1"
                        value={formData.quantity}
                        onChange={handleChange}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 p-2 border"
                    />
                </div>

                {/* Urgency */}
                <div>
                    <label className="block text-sm font-medium text-gray-700">Urgency Level</label>
                    <div className="mt-2 flex gap-4">
                        {['Standard', 'Urgent', 'Emergency'].map((level) => (
                            <label key={level} className="flex items-center">
                                <input
                                    type="radio"
                                    name="urgency"
                                    value={level}
                                    checked={formData.urgency === level}
                                    onChange={handleChange}
                                    className="text-green-600 focus:ring-green-500"
                                />
                                <span className="ml-2">{level}</span>
                            </label>
                        ))}
                    </div>
                </div>

                {/* Location Placeholder */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 flex items-center gap-1">
                        <MapPin size={16} /> Pickup Address
                    </label>
                    <textarea
                        name="address"
                        rows="3"
                        required
                        value={formData.address}
                        onChange={handleChange}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 p-2 border"
                        placeholder="Enter full address or use map..."
                    ></textarea>
                </div>

                {/* Live Price Estimation */}
                <PriceEstimator data={formData} />

                <button
                    type="submit"
                    className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                >
                    Confirm Pickup Request
                </button>
            </form>
        </div>
    );
};

export default ServiceRequestForm;
