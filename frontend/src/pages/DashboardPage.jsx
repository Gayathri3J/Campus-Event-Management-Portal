import React from 'react';
import { useNavigate } from 'react-router-dom';

const DashboardPage = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // In a real app, you'd also clear auth tokens here
    console.log('User logged out.');
    // Clear any session or auth state here if implemented
    navigate('/login');
  };

  return (
    <div className="flex flex-col justify-center items-center min-h-screen text-center">
      <h1 className="text-4xl font-bold">Welcome to the Dashboard!</h1>
      <p className="mt-2 text-lg">You have successfully logged in.</p>
      <button onClick={handleLogout} className="mt-8 px-6 py-3 border-none rounded-md bg-red-500 text-white text-base cursor-pointer transition-colors hover:bg-red-600">Logout</button>
    </div>
  );
};

export default DashboardPage;