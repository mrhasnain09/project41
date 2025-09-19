"use client";

import React from "react";
import Link from "next/link";

const ContactPage: React.FC = () => {
  return (
    <main className="flex min-h-screen bg-yellow-800 text-gray-900">
      
      {/* Main Content */}
      <section className="flex-1 flex flex-col items-center justify-start px-6 py-10">
        
        {/* Heading */}
        <h1 className="text-4xl font-bold mb-6">Contact Us</h1>

        {/* Description */}
        <p className="text-lg text-gray-700 max-w-2xl text-center leading-relaxed mb-8">
          We’d love to hear from you! Please fill out the form below to get in touch.  
          Our team will respond as quickly as possible.
        </p>

        {/* Form */}
        <form className="w-full max-w-md flex flex-col space-y-4 mb-10">
          <input 
            type="text" 
            placeholder="Your Name" 
            className="p-3 border rounded-lg shadow-sm"
          />
          <input 
            type="email" 
            placeholder="Your Email" 
            className="p-3 border rounded-lg shadow-sm"
          />
          <textarea 
            placeholder="Your Message" 
            className="p-3 border rounded-lg shadow-sm h-28"
          />
          <button 
            type="submit" 
            className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
          >
            Send Message
          </button>
        </form>

        {/* Image */}
        <div className="w-72 h-72 rounded-xl overflow-hidden shadow-md border bg-white">
          <img
            src="man2.jpg"  // 👈 apni image ko public folder me dal kar yahan path update karein
            alt="Contact"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Sidebar (Right Side) */}
      <aside className="w-48 bg-yellow-500 shadow-lg p-6 flex flex-col space-y-6">
        <div className="text-2xl font-bold mb-6">Menu</div>
        <nav className="flex flex-col space-y-4">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <Link href="/contact" className="hover:text-blue-600">Contact</Link>
        </nav>
      </aside>
    </main>
  );
};

export default ContactPage;
