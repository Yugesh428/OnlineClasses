// components/Courses.tsx
import Image from "next/image";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

const courses = [
  {
    id: 1,
    category: "Technology",
    title: "Advanced Web Development",
    description:
      "Master modern web technologies including React, Node.js, and cloud deployment strategies.",
    rating: "4.9 (1.2k)",
    image: "https://picsum.photos/seed/tech/400/200", // Replace with your own image
  },
  {
    id: 2,
    category: "Business",
    title: "Strategic Leadership & Management",
    description:
      "Develop critical leadership skills to manage teams effectively and drive organizational success.",
    rating: "4.8 (850)",
    image: "https://picsum.photos/seed/business/400/200",
  },
  {
    id: 3,
    category: "Data Science",
    title: "Data Analytics Fundamentals",
    description:
      "Learn how to extract insights from raw data using Python, SQL, and data visualization tools.",
    rating: "4.7 (2.1k)",
    image: "https://picsum.photos/seed/data/400/200",
  },
];

export default function Courses() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-blue">
            Our Popular Courses
          </h2>
          <div className="section-divider" />
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover the most sought-after skills to advance your career.
          </p>
        </div>

        {/* Course Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <Card
              key={course.id}
              className="border border-gray-100 shadow-card hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col"
            >
              {/* Course Image */}
              <div className="relative w-full h-48">
                <Image
                  src={course.image}
                  alt={course.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>

              <CardHeader className="pb-0">
                {/* Category as heading */}
                <h3 className="text-2xl font-bold text-gray-800">
                  {course.category}
                </h3>
              </CardHeader>
              <CardContent className="pt-2">
                {/* Course Title with bullet/indent */}
                <div className="pl-4 border-l-2 border-primary-orange/30">
                  <h4 className="text-lg font-semibold text-gray-800">
                    {course.title}
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed mt-1">
                    {course.description}
                  </p>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between items-center pt-3 border-t border-gray-100 mt-auto">
                <a
                  href="#"
                  className="text-primary-orange font-semibold hover:underline inline-flex items-center gap-1 text-sm"
                >
                  Enroll <ArrowRight className="h-4 w-4" />
                </a>
                <span className="font-bold text-primary-blue text-sm">
                  {course.rating}
                </span>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* View All Link */}
        <div className="text-center mt-12">
          <a
            href="#"
            className="text-primary-blue font-semibold hover:underline inline-flex items-center gap-1 text-base"
          >
            View All <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
