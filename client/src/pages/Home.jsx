import React from 'react';
import { Link } from 'react-router-dom';
import { Recycle, Clock, MapPin } from 'lucide-react';

const Home = () => {
    return (
        <div className="flex flex-col items-center">
            {/* Hero Section */}
            <div className="text-center py-16 px-4 max-w-4xl">
                <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                    On-Demand <span className="text-green-600">Waste Collection</span> Made Easy
                </h1>
                <p className="text-xl text-gray-600 mb-8">
                    QuickClean connects you with reliable waste collectors instantly.
                    Schedule pickups, track requests, and keep your environment clean.
                </p>
                <Link
                    to="/request-service"
                    className="bg-green-600 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-green-700 transition"
                >
                    Book a Pickup Now
                </Link>
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-3 gap-8 w-full max-w-6xl px-4 py-12">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
                    <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Recycle className="text-green-600" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Waste Categorization</h3>
                    <p className="text-gray-500">Select specific waste types for proper disposal and recycling.</p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
                    <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Clock className="text-blue-600" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Real-Time Scheduling</h3>
                    <p className="text-gray-500">Choose Standard, Urgent, or Emergency pickup options.</p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
                    <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                        <MapPin className="text-purple-600" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Location Tracking</h3>
                    <p className="text-gray-500">Integrated maps to pinpoint your exact pickup location.</p>
                </div>
            </div>
        </div>
    );
};

export default Home;
