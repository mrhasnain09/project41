"use client";

import React from "react";
import Link from "next/link";

const HomePage: React.FC = () => {
  return (
    <main className="flex min-h-screen bg-red-700 text-gray-900">
      
      {/* Main Content */}
      <section className="flex-1 flex flex-col items-center justify-start px-6 py-10">
        
        {/* Heading */}
        <h1 className="text-4xl font-bold mb-6">Welcome to Gents Store</h1>

        {/* Button */}
        <Link
          href="/contact"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition mb-6"
        >
          Get Started
        </Link>

        {/* Description */}
        <p className="text-lg text-white max-w-2xl text-center leading-relaxed mb-8">
          Discover premium men’s fashion, quality clothing, and stylish accessories.  
          Our store is dedicated to bringing you comfort, elegance, and the best shopping experience.
        </p>

        {/* Image */}
        <div className="w-72 h-72 rounded-xl overflow-hidden shadow-md border bg-white">
          <img
            src="man.jpg"  // 👈 apni image public folder me dal kar yahan path update karein
            alt="Gents Store"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Sidebar (Right Side) */}
      <aside className="w-48 bg-red-900 shadow-lg p-6 flex flex-col space-y-6">
        <div className="text-2xl font-bold text-white mb-6">Menu</div>
        <nav className="flex flex-col space-y-4">
          <Link href="/" className="hover:text-white">Home</Link>
          <Link href="/contact" className="hover:text-white">Contact</Link>
        </nav>
      </aside>
    </main>
  );
};

export default HomePage;
