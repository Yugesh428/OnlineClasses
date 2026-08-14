/* eslint-disable react/no-unescaped-entities */
"use client";

import React from "react";
import Navbar from "@/components/contents/navbar/navbar"; // Adjust path if needed
import Footer from "@/components/contents/footer/footer"; // Adjust path if needed
import { ChevronDown, MapPin, Mail, Phone } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#F9FAFB] font-sans flex flex-col">
      {/* 1. Existing Navbar */}
      <Navbar />

      {/* 2. Main Content Area */}
      <main className="flex-grow max-w-6xl mx-auto w-full px-4 sm:px-6 py-16">
        {/* Hero Title */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-3">
            Get in Touch
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto text-sm md:text-base">
            We're here to help and answer any question you might have. We look
            forward to hearing from you.
          </p>
        </div>

        {/* Contact Details & Form Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Left Card: Office Information */}
          <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm">
            <h2 className="text-xl font-bold text-blue-900 mb-8">
              Office Information
            </h2>

            <div className="space-y-8">
              {/* Address */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 mt-1 w-8 h-8 bg-blue-50 text-blue-900 rounded-full flex items-center justify-center">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">
                    Headquarters
                  </h4>
                  <p className="text-sm text-gray-500 mt-1 leading-relaxed">
                    123 Education Lane
                    <br />
                    Learning City, ED 90210
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 mt-1 w-8 h-8 bg-blue-50 text-blue-900 rounded-full flex items-center justify-center">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">
                    Email Us
                  </h4>
                  <p className="text-sm text-gray-500 mt-1">
                    support@edupro.com
                    <br />
                    info@edupro.com
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 mt-1 w-8 h-8 bg-blue-50 text-blue-900 rounded-full flex items-center justify-center">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">
                    Call Us
                  </h4>
                  <p className="text-sm text-gray-500 mt-1">
                    +1 (555) 123-4567
                    <br />
                    Mon-Fri, 9am-6pm EST
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Card: Message Form */}
          <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm">
            <h2 className="text-xl font-bold text-blue-900 mb-6">
              Send us a Message
            </h2>

            <form className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="firstName"
                    className="block text-sm font-medium text-gray-700 mb-1.5"
                  >
                    First Name
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    placeholder="Jane"
                    className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                  />
                </div>
                <div>
                  <label
                    htmlFor="lastName"
                    className="block text-sm font-medium text-gray-700 mb-1.5"
                  >
                    Last Name
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    placeholder="Doe"
                    className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="jane.doe@example.com"
                  className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-transparent"
                />
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Subject
                </label>
                <div className="relative">
                  <select
                    id="subject"
                    className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-transparent appearance-none bg-white text-gray-600"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select a subject...
                    </option>
                    <option value="general">General Inquiry</option>
                    <option value="support">Technical Support</option>
                    <option value="billing">Billing</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-3 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="How can we help you?"
                  className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-transparent resize-none"
                />
              </div>

              <button
                type="button"
                className="bg-blue-900 text-white text-sm font-medium rounded-full px-8 py-2.5 hover:bg-blue-800 transition-colors shadow-sm"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* 3. Interactive Map Section */}
        <div className="relative w-full h-[350px] md:h-[400px] rounded-xl overflow-hidden border border-gray-200">
          {/* Background Map Image */}
          <img
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1000&auto=format&fit=crop"
            alt="Campus Map"
            className="w-full h-full object-cover brightness-90"
          />

          {/* Left Map Legend */}
          <div className="absolute inset-y-0 left-0 w-1/3 bg-white/80 backdrop-blur-sm p-6 hidden md:flex flex-col justify-center border-r border-gray-200">
            <ul className="space-y-3 text-xs text-gray-600 font-medium">
              <li className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-blue-800 text-white flex items-center justify-center text-[10px]">
                  1
                </span>
                Admissions & Welcome Center
              </li>
              <li className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-blue-800 text-white flex items-center justify-center text-[10px]">
                  2
                </span>
                University Library
              </li>
              <li className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-blue-800 text-white flex items-center justify-center text-[10px]">
                  3
                </span>
                Science & Tech Hub
              </li>
              <li className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-blue-800 text-white flex items-center justify-center text-[10px]">
                  4
                </span>
                Student Union
              </li>
              <li className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-blue-800 text-white flex items-center justify-center text-[10px]">
                  5
                </span>
                Arts Faculty
              </li>
              <li className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-blue-800 text-white flex items-center justify-center text-[10px]">
                  6
                </span>
                Campus Bookstore
              </li>
              <li className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-blue-800 text-white flex items-center justify-center text-[10px]">
                  7
                </span>
                Parking Structure
              </li>
              <li className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-blue-800 text-white flex items-center justify-center text-[10px]">
                  8
                </span>
                Gymnasium
              </li>
            </ul>
          </div>

          {/* Map Tooltip Box */}
          <div className="absolute bottom-8 right-6 bg-white p-4 rounded-xl shadow-xl border border-gray-100 max-w-[220px]">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-800 text-white flex items-center justify-center text-xs font-bold -mt-6 border-2 border-white shadow-sm">
                14
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-800">
                  EduPro Campus
                </h4>
                <p className="text-[10px] text-gray-500 mt-0.5">
                  City University
                  <br />
                  Welcome Center
                </p>
              </div>
            </div>
            <div className="mt-2 pt-2 border-t border-gray-100">
              <p className="text-[10px] text-gray-500">
                Located in the heart of the educational district.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* 4. Existing Footer */}
      <Footer />
    </div>
  );
}
