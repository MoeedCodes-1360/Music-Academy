// "use client"
import FeaturedCourses from "@/components/FeaturedCourses";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import Instructors from "@/components/Instructors";
import Navbar from "@/components/Navbar";
import TestimonialCards from "@/components/TestimonialCards";
import UpcomingWebinars from "@/components/UpcomingWebinars";
import Whychooseus from "@/components/Whychooseus";
import { loadComponents } from "next/dist/server/load-components";
import Image from "next/image";

// import { useState } from "react";

export default function Home() {
  // let [count,setCount]=useState(0)
  // console.log("hey");
  
  return (
    <>
    <main className="min-h-screen bg-black/96 antialiased flex flex-col bg-grid-white/[0.2]">
    <div className="text-2xl text-center">chai aur code</div>
    
    <HeroSection />
    <FeaturedCourses />
    <Whychooseus />
    <TestimonialCards />
    <UpcomingWebinars />
    <Instructors />
    <Footer />
    </main>
    </>
  )
}
