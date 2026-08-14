"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";

export default function CourseCategory() {
  const [activeCategory, setActiveCategory] = useState("Java");

  const categories = ["Java", "React", "Next.js", "Python", "UI/UX Design"];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm w-full">
      {/* Heading */}
      <h2 className="text-lg font-bold text-gray-900 mb-2">Course category</h2>

      {/* Separator line */}
      <div className="border-b border-gray-200 mb-4"></div>

      {/* Vertical Menu List */}
      <div className="flex flex-col space-y-1">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`flex items-center justify-between px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
              activeCategory === category
                ? "bg-blue-50 text-blue-700"
                : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
            }`}
          >
            <span>{category}</span>
            {/* Chevron only shows for the active category */}
            {activeCategory === category && (
              <ChevronRight className="w-4 h-4 text-blue-700" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
