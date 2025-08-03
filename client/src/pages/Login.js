import React, { useState } from 'react';

const FurMateWebsite = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isHovered, setIsHovered] = useState(false);

  const handleSubmit = () => {
    console.log('Login attempted with:', { email, password });
    // Handle login logic here
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden flex">
        {/* Left Side - Logo and Branding */}
        <div className="flex-1 bg-gradient-to-br from-purple-100 to-white p-12 flex items-center justify-center relative">
          {/* Circular Background */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-96 h-96 rounded-full border-4 border-purple-300 border-dashed opacity-30"></div>
          </div>
          
          {/* Main Content */}
          <div className="text-center z-10">
            {/* Registered Trademark */}
            <div className="absolute top-8 right-8">
              <span className="inline-flex items-center justify-center w-8 h-8 bg-purple-200 text-purple-600 rounded-full text-sm font-bold">
                ®
              </span>
            </div>
            
            {/* Main Logo Text */}
            <div className="mb-8">
              <h1 className="text-6xl font-light text-purple-400 mb-2">
                find
              </h1>
              <h1 className="text-6xl font-light text-purple-500 mb-2">
                your
              </h1>
              <h1 className="text-6xl font-bold text-purple-600">
                furMate
              </h1>
            </div>
            
            {/* Dog Icon */}
            <div className="relative">
              <div className="w-32 h-32 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center mx-auto shadow-lg transform hover:scale-105 transition-transform duration-300">
                <svg viewBox="0 0 100 100" className="w-20 h-20 text-white">
                  {/* Dog Head */}
                  <ellipse cx="50" cy="45" rx="25" ry="20" fill="currentColor"/>
                  
                  {/* Dog Ears */}
                  <ellipse cx="35" cy="30" rx="8" ry="15" fill="currentColor" transform="rotate(-30 35 30)"/>
                  <ellipse cx="65" cy="30" rx="8" ry="15" fill="currentColor" transform="rotate(30 65 30)"/>
                  
                  {/* Dog Eye */}
                  <circle cx="45" cy="40" r="3" fill="white"/>
                  
                  {/* Dog Nose */}
                  <ellipse cx="50" cy="50" rx="3" ry="2" fill="white" opacity="0.8"/>
                  
                  {/* Dog Body/Neck suggestion */}
                  <ellipse cx="50" cy="70" rx="15" ry="10" fill="currentColor" opacity="0.7"/>
                </svg>
              </div>
              
              {/* Paw prints decoration */}
              <div className="absolute -bottom-4 -left-4 w-6 h-6 text-purple-300 opacity-50">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                </svg>
              </div>
              
              <div className="absolute -top-4 -right-4 w-4 h-4 text-purple-300 opacity-30">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
        
        {/* Right Side - Login Form */}
        <div className="flex-1 p-12 flex items-center justify-center bg-white">
          <div className="w-full max-w-md">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
              Login to your account
            </h2>
            
            <div className="space-y-6">
              {/* Email Input */}
              <div>
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all duration-200 bg-gray-50 text-gray-700 placeholder-gray-400"
                />
              </div>
              
              {/* Password Input */}
              <div>
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all duration-200 bg-gray-50 text-gray-700 placeholder-gray-400"
                />
              </div>
              
              {/* Submit Button */}
              <button
                onClick={handleSubmit}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className={`w-full py-4 rounded-xl font-semibold text-white transition-all duration-300 transform ${
                  isHovered 
                    ? 'bg-gradient-to-r from-purple-600 to-purple-700 scale-105 shadow-lg' 
                    : 'bg-gradient-to-r from-purple-500 to-purple-600'
                } hover:shadow-xl`}
              >
                Submit
              </button>
            </div>
            
            {/* Additional Links */}
            <div className="mt-8 text-center space-y-4">
              <button className="text-purple-600 hover:text-purple-700 font-medium transition-colors duration-200">
                Login as admin
              </button>
              
              <div className="flex items-center justify-center space-x-2 text-gray-600">
                <span>New here?</span>
                <button className="text-purple-600 hover:text-purple-700 font-medium underline transition-colors duration-200">
                  create an account!
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Floating Elements */}
      <div className="absolute top-10 left-10 w-4 h-4 bg-purple-300 rounded-full opacity-30 animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-6 h-6 bg-purple-400 rounded-full opacity-40 animate-pulse" style={{animationDelay: '1s'}}></div>
      <div className="absolute top-1/3 right-10 w-3 h-3 bg-purple-200 rounded-full opacity-50 animate-pulse" style={{animationDelay: '2s'}}></div>
    </div>
  );
};

export default FurMateWebsite;