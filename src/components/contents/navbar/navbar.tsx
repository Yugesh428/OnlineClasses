"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent } from "@/components/ui/sheet";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50 py-4 border-b border-gray-100">
      <div className="container flex items-center justify-between">
        <Link
          href="/"
          className="text-2xl font-bold text-primary-blue tracking-tight"
        >
          Edu<span className="text-primary-orange">Pro</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            href="/"
            className="text-gray-700 hover:text-primary-blue font-medium transition"
          >
            Home
          </Link>
          <Link
            href="/courses"
            className="text-gray-700 hover:text-primary-blue font-medium transition"
          >
            Courses
          </Link>
          <Link
            href="/contact"
            className="text-gray-700 hover:text-primary-blue font-medium transition"
          >
            Contact
          </Link>
        </div>

        {/* Desktop buttons */}
        <div className="hidden md:flex items-center gap-4">
          <Link href="/courses">
            <Button className="bg-primary-blue hover:bg-blue-700 text-white">
              Enroll Now
            </Button>
          </Link>
          <Link href="/signup">
            <Button
              variant="outline"
              className="border-primary-blue text-primary-blue hover:bg-blue-light"
            >
              Sign Up
            </Button>
          </Link>
        </div>

        {/* Mobile menu – using manual open state */}
        <div className="md:hidden">
          <Button
            variant="ghost"
            size="icon"
            className="text-gray-600"
            onClick={() => setIsOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </Button>
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetContent side="right" className="w-[280px] sm:w-[350px]">
              <div className="flex flex-col gap-6 mt-8">
                <Link
                  href="/"
                  className="text-lg font-medium hover:text-primary-blue"
                  onClick={() => setIsOpen(false)}
                >
                  Home
                </Link>
                <Link
                  href="/courses"
                  className="text-lg font-medium hover:text-primary-blue"
                  onClick={() => setIsOpen(false)}
                >
                  Courses
                </Link>
                <Link
                  href="/contact"
                  className="text-lg font-medium hover:text-primary-blue"
                  onClick={() => setIsOpen(false)}
                >
                  Contact
                </Link>
                <div className="flex flex-col gap-3 mt-4">
                  <Link href="/courses" onClick={() => setIsOpen(false)}>
                    <Button className="bg-primary-blue hover:bg-blue-700 text-white w-full">
                      Enroll Now
                    </Button>
                  </Link>
                  <Link href="/signup" onClick={() => setIsOpen(false)}>
                    <Button
                      variant="outline"
                      className="border-primary-blue text-primary-blue hover:bg-blue-light w-full"
                    >
                      Sign Up
                    </Button>
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
