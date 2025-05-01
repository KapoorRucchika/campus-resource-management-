
import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <div className="relative bg-college-navy text-white overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-20">
        <img
          src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158"
          alt="College background"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="relative z-10 py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            <span className="block">Welcome to</span>
            <span className="block text-college-gold">College Chronicle Connect</span>
          </h1>
          <p className="mt-6 max-w-lg mx-auto text-xl sm:max-w-2xl">
            Discover campus events, celebrations, and academic milestones - past and present.
            Stay connected with your college community.
          </p>
          <div className="mt-10 max-w-sm mx-auto sm:max-w-none sm:flex sm:justify-center">
            <div className="space-y-4 sm:space-y-0 sm:space-x-4">
              <Link to="/events">
                <Button className="bg-college-gold text-college-navy hover:bg-college-gold/90 px-8 py-3 text-base font-medium">
                  Browse Events
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="outline" className="text-white border-white hover:bg-white/10 px-8 py-3 text-base font-medium">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
