// components/Hero.tsx
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-blue-50 to-white border-b border-blue-100/50">
      <div className="container grid md:grid-cols-2 gap-12 items-center">
        {/* Left content */}
        <div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-primary-blue">
            Unlock Your Potential with{" "}
            <span className="text-primary-orange">Expert-Led</span> Learning
          </h1>
          <p className="mt-6 text-lg text-gray-600 max-w-lg">
            Join thousands of students achieving their goals through our
            comprehensive, industry-relevant courses designed for real-world
            success.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            <Button
              size="lg"
              className="bg-primary-blue hover:bg-blue-700 text-white"
            >
              Explore Courses
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-primary-blue text-primary-blue hover:bg-blue-light"
            >
              Watch Video
            </Button>
          </div>

          {/* Tagline */}
          <p className="mt-8 text-sm font-medium text-primary-blue/70 italic">
            Our program courses are a student solution.
          </p>
        </div>

        {/* Right image */}
        <div className="hidden md:block">
          <div className="relative w-full h-[300px] lg:h-[400px] rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="https://picsum.photos/seed/hero/800/600"
              alt="Students learning online"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1200px) 50vw, 33vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
