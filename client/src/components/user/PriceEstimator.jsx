import React, { useMemo } from 'react';

const PriceEstimator = ({ data }) => {
    const estimatedTotal = useMemo(() => {
        const baseRates = {
            'Bio-degradable': 10,
            'Recyclable': 5,
            'Hazardous': 25,
            'E-waste': 15,
            'Construction': 8
        };

        const urgencyMultipliers = {
            'Standard': 1,
            'Urgent': 1.5,
            'Emergency': 2.5
        };

        const rate = baseRates[data.wasteType] || 0;
        const multiplier = urgencyMultipliers[data.urgency] || 1;

        return Math.round(rate * data.quantity * multiplier);
    }, [data]);

    return (
        <div className="bg-gray-50 p-4 rounded-md border border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Estimated Cost</h3>
            <div className="mt-2 flex justify-between items-center">
                <span className="text-sm text-gray-500">
                    {data.quantity}kg {data.wasteType} ({data.urgency})
                </span>
                <span className="text-2xl font-bold text-green-700">
                    ₹{estimatedTotal}
                </span>
            </div>
            <p className="text-xs text-gray-400 mt-1">*Final price may vary based on actual weight.</p>
        </div>
    );
};

export default PriceEstimator;
