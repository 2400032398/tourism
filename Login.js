import React, { useState } from 'react';
import { Lock, User, Shield, MapPin, Home, Mail } from 'lucide-react';

const Login = ({ onLogin }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const { email, password } = formData;

    // 1. Validate Password
    if (password !== "pass123") {
      alert("Invalid Password! Please use: pass123");
      return;
    }

    // 2. Role Assignment Logic
    let role = "";
    if (email === "admin@test.com") role = "admin";
    else if (email === "host@test.com") role = "host";
    else if (email === "user@test.com") role = "tourist";
    else if (email === "guide@test.com") role = "guide";
    else {
      alert("User not found! Use: admin@test.com, host@test.com, user@test.com, or guide@test.com");
      return;
    }

    // 3. Log the user in
    onLogin({ 
      name: email.split('@')[0].toUpperCase(), 
      role: role,
      email: email 
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4 font-sans">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
        <div className="text-center mb-8">
          <div className="inline-block p-3 bg-indigo-100 text-indigo-600 rounded-full mb-4">
            <Lock size={30} />
          </div>
          <h2 className="text-3xl font-bold text-gray-900">
            {isRegistering ? 'Join Platform' : 'Member Login'}
          </h2>
          <p className="text-gray-500 mt-2">Default Password: <span className="font-mono text-indigo-600">pass123</span></p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700">Email Address</label>
            <div className="relative mt-1">
              <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
              <input 
                type="email" 
                required
                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                placeholder="user@test.com"
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700">Password</label>
            <div className="relative mt-1">
              <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
              <input 
                type="password" 
                required
                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                placeholder="••••••••"
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
            </div>
          </div>

          <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl transition-all shadow-lg active:scale-95">
            {isRegistering ? 'Create Account' : 'Sign In'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button 
            onClick={() => setIsRegistering(!isRegistering)}
            className="text-sm text-indigo-600 font-medium hover:underline"
          >
            {isRegistering ? 'Already have an account? Login' : "Need an account? Register as Guest"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;