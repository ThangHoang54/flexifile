import React from "react";
import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <main className="relative flex flex-col items-center justify-center h-screen bg-white overflow-hidden text-center px-6">
      {/* Background Gradient Animation */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-100 via-white to-yellow-100 animate-pulse opacity-70"></div>

  
      {/* Rain Effect Layer */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 180 }).map((_, i) => {
          const size = Math.random() * 2 + 1.5; // raindrop thickness
          const length = Math.random() * 40 + 60; // raindrop length
          const duration = 1 + Math.random() * 12.8; // fall speed
          const delay = Math.random() * 2; // start offset
          const opacity = 0.5 + Math.random() * 0.5; // natural variation

          return (
            <span
              key={i}
              className="rain-drop"
              style={{
                left: `${Math.random() * 100}%`,
                width: `${size}px`,
                height: `${length}px`,
                animationDuration: `${duration}s`,
                animationDelay: `${delay}s`,
                opacity: opacity,
              }}
            ></span>
          );
        })}
      </div>
      <div className="relative flex flex-col items-center bg-gray-200 rounded-full  backdrop-blur-md p-10 shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-xl">

      {/* Big 404 */}
      <h1 className="relative text-9xl font-extrabold tracking-tight drop-shadow-xl bg-gradient-to-r from-red-500 to-pink-400 bg-clip-text text-transparent animate-fade-in">
        404
      </h1>

      {/* Message */}
      <p className="relative mt-4 text-lg text-gray-700 max-w-md animate-fade-in-up">
        Oops! The page you’re looking for doesn’t exist or has been moved.
      </p>

      {/* Button */}
      <Link
        to="/"
        className="relative mt-8 px-10 py-3 bg-gray-600 backdrop-blur-md border border-white/60 text-white font-semibold rounded-full shadow-lg hover:shadow-xl hover:scale-105 hover:bg-gray-900  transition-all duration-300"
      >
        Back to Home
      </Link>
      </div>
      {/* Floating Glowing Orbs */}
      <div className="absolute top-20 left-10 w-40 h-40 bg-blue-400 rounded-full opacity-40 blur-2xl animate-float"></div>
      <div className="absolute top-40 right-20 w-32 h-32 bg-purple-400 rounded-full opacity-40 blur-2xl animate-float delay-1000"></div>
      <div className="absolute bottom-40 left-32 w-36 h-36 bg-gray-400 rounded-full opacity-40 blur-2xl animate-float delay-2000"></div>
      <div className="absolute bottom-20 right-16 w-28 h-28 bg-orange-400 rounded-full opacity-40 blur-2xl animate-float delay-3000"></div>
      <div className="absolute top-1/4 left-1/2 w-44 h-44 bg-yellow-400 rounded-full opacity-40 blur-3xl animate-float delay-1500"></div>
      <div className="absolute top-32 right-1/3 w-24 h-24 bg-red-300 rounded-full opacity-50 blur-2xl animate-float delay-2500"></div>
    </main>
  );
};

export default NotFoundPage;