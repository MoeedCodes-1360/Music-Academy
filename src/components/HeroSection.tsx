import Link from "next/link";
import React from "react";
import { Spotlight } from "@/components/ui/Spotlight";
import { Button } from "@/components/ui/moving-border";


function HeroSection() {
  return (
    <div
      className="h-screen md:h-[40rem] w-auto rounded-md flex flex-col
     items-center justify-center relative overflow-hidden"
    >
        <Spotlight
        className="-top-0 left-0 md:-top-20 md:left-60"
        fill="white"
      />
      <div className="p-4 relative z-10 w-full text-center h-auto">
        <h1 className="text-white text-4xl font-bold mx-auto">Master the art of music</h1>
        <p className="text-white mx-auto  w-4xl  overflow-hidden">
          Dive into our comprehensive music courses and transform your musical
          journey today. Whether you're a beginner or looking to refine your
          skills, join us to unlock your true potential.
        </p>
        <Link href={"/courses"}>
        {<Button                    
         borderRadius="1.5rem"
         className="bg-black text-white dark:text-white   dark:border-slate-800"
        >Explore Courses</Button>}
        </Link>
      </div> 
    </div>
  );
}

export default HeroSection;
