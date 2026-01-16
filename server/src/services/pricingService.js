export const calculatePrice = (wasteType, quantity, urgency) => {
    const baseRates = {
        'Bio-degradable': 10, // per kg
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

    const basePrice = (baseRates[wasteType] || 10) * quantity;
    const finalPrice = basePrice * (urgencyMultipliers[urgency] || 1);

    return Math.round(finalPrice);
};
