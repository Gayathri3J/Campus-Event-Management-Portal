import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    setError(''); // Clear previous errors

    // Basic validation
    if (!email || !password) {
      setError('Email and password are required.');
      return;
    }

    // API call to backend for login
    fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error('Invalid credentials');
        }
        return res.json();
      })
      .then((data) => {
        console.log('Login successful:', data);
        navigate('/dashboard');
      })
      .catch((err) => {
        setError(err.message);
      });
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form className="bg-white p-8 rounded-lg shadow-md w-full max-w-md text-center" onSubmit={handleSubmit}>
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Campus Event Portal Login</h2>
        {error && <p className="text-red-500 mb-4">{error}</p>}
        <div className="mb-4 text-left">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your registered email"
            className="w-full p-3 border border-gray-300 rounded-md box-border"
            required
          />
        </div>
        <div className="mb-4 text-left">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="w-full p-3 border border-gray-300 rounded-md box-border"
            required
          />
        </div>
        <button type="submit" className="w-full p-3 border-none rounded-md bg-blue-500 text-white text-base cursor-pointer transition-colors hover:bg-blue-600">Login</button>
        <p className="mt-4 text-sm">
          <a href="/forgot-password" className="text-blue-500">Forgot Password?</a>
        </p>
        <p className="mt-2 text-sm">
          Don't have an account? <a href="/signup" className="text-blue-500">Signup</a>
        </p>
      </form>
    </div>
  );
};

export default LoginPage;