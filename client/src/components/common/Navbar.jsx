import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav className="bg-white shadow">
            <div className="container mx-auto px-6 py-3 flex justify-between items-center">
                <Link to="/" className="text-xl font-bold text-gray-800">QuickClean</Link>
                <div className="flex items-center space-x-4">
                    <Link to="/" className="text-gray-800 hover:text-green-600">Home</Link>
                    <Link to="/request-service" className="text-gray-800 hover:text-green-600">Request Service</Link>
                    <Link to="/dashboard" className="text-gray-800 hover:text-green-600">Dashboard</Link>
                    <Link to="/login" className="text-gray-800 hover:text-green-600">Login</Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
