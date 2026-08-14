import React from "react";
import Navbar from "../../components/contents/navbar/navbar";
import CourseCategory from "../../components/contents/courseCategory/courseCategory";

export default function CoursesPage() {
  return (
    <div className="min-h-screen bg-[#F9FAFB] font-sans flex flex-col">
      <Navbar />

      <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-8 flex-grow">
        {/* 2-Column Flex Layout */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Left Sidebar - Fixed width, zero top margin for perfect alignment */}
          <aside className="w-full lg:w-64 flex-shrink-0">
            <CourseCategory />
          </aside>

          {/* Right Main Content - Fills remaining space */}
          <section className="flex-1 w-full">
            {/* Our Popular Courses Section */}
            <div className="flex flex-col items-center mb-12">
              <h2 className="text-3xl font-bold text-blue-900">
                Our Popular Courses
              </h2>
              {/* Orange Underline */}
              <div className="w-16 h-1 bg-orange-500 mt-2 rounded-full"></div>
              <p className="text-gray-500 mt-4 text-sm md:text-base">
                Discover the most sought-after skills to advance your career.
              </p>
            </div>

            {/* 3-Column Popular Courses Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
              {/* Card 1: Technology */}
              <div className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-lg transition-shadow">
                <img
                  src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1000&auto=format&fit=crop"
                  alt="Technology"
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  Technology
                </h3>
                <div className="border-l-4 border-orange-400 pl-3">
                  <h4 className="font-semibold text-gray-800 text-base">
                    Advanced Web Development
                  </h4>
                  <p className="text-gray-500 text-sm mt-1 leading-relaxed">
                    Master modern web technologies including React, Node.js, and
                    cloud deployment strategies.
                  </p>
                </div>
              </div>

              {/* Card 2: Business */}
              <div className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-lg transition-shadow">
                <img
                  src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1000&auto=format&fit=crop"
                  alt="Business"
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  Business
                </h3>
                <div className="border-l-4 border-orange-400 pl-3">
                  <h4 className="font-semibold text-gray-800 text-base">
                    Strategic Leadership & Management
                  </h4>
                  <p className="text-gray-500 text-sm mt-1 leading-relaxed">
                    Develop critical leadership skills to manage teams
                    effectively and drive organizational success.
                  </p>
                </div>
              </div>

              {/* Card 3: Data Science */}
              <div className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-lg transition-shadow">
                <img
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop"
                  alt="Data Science"
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  Data Science
                </h3>
                <div className="border-l-4 border-orange-400 pl-3">
                  <h4 className="font-semibold text-gray-800 text-base">
                    Data Analytics Fundamentals
                  </h4>
                  <p className="text-gray-500 text-sm mt-1 leading-relaxed">
                    Learn how to extract insights from raw data using Python,
                    SQL, and data visualization tools.
                  </p>
                </div>
              </div>
            </div>

            {/* You can put your <Courses /> component here if you want the Java Grid below this */}
            {/* <Courses /> */}
          </section>
        </div>
      </main>
    </div>
  );
}
