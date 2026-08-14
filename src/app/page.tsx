// app/page.tsx
import Navbar from "@/components/contents/navbar/navbar";
import Hero from "@/components/contents/hero/hero";
import Courses from "@/components/contents/courses/courses";
import Testimonials from "@/components/contents/Testimonials/testimonials";
import Footer from "@/components/contents/footer/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Courses />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
