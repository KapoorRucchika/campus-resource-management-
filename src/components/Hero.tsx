
import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Users, Sparkles } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const Hero = () => {
  // Testimonials from students who have already joined
  const testimonials = [
    { id: 1, name: "Aisha Singh", quote: "The workshops helped me land my dream internship!", avatar: "AS" },
    { id: 2, name: "Rahul Mehta", quote: "CSI events transformed my coding skills completely!", avatar: "RM" },
    { id: 3, name: "Priya Sharma", quote: "The hackathon was challenging but incredibly rewarding!", avatar: "PS" }
  ];

  // List of registered students (showing only initials for privacy)
  const registeredStudents = [
    { id: "CSI001", initials: "AK" },
    { id: "CSI002", initials: "RJ" },
    { id: "CSI003", initials: "SP" },
    { id: "CSI004", initials: "MN" },
    { id: "CSI005", initials: "DT" },
    { id: "CSI006", initials: "KS" },
    { id: "CSI007", initials: "VP" },
    { id: "CSI008", initials: "AR" },
  ];

  return (
    <div className="relative bg-gradient-to-br from-purple-800 to-purple-600 text-white overflow-hidden">
      {/* Abstract tech pattern background */}
      <div className="absolute inset-0 z-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M0 40L40 0M20 40L40 20M0 20L20 0" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Main hero content */}
      <div className="relative z-10 py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-purple-500/30 px-4 py-2 rounded-full inline-flex items-center">
              <Sparkles className="h-5 w-5 text-yellow-300 mr-2" />
              <span className="text-sm font-medium">20 students already registered!</span>
            </div>
          </div>
          
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl mb-6">
            <span className="block">Welcome to</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-200 to-pink-200">
              CSI Learning & Innovation
            </span>
          </h1>
          
          <p className="mt-6 max-w-xl mx-auto text-xl sm:max-w-2xl leading-relaxed">
            Join our vibrant community of tech innovators. Get access to exclusive workshops, 
            hackathons, and cutting-edge learning opportunities.
          </p>
          
          {/* Call to action buttons */}
          <div className="mt-10 max-w-sm mx-auto sm:max-w-none sm:flex sm:justify-center gap-4">
            <Link to="/login">
              <Button className="w-full sm:w-auto bg-white text-purple-700 hover:bg-purple-50 px-8 py-3 text-base font-medium shadow-lg hover:shadow-xl transition-all">
                Join Now
              </Button>
            </Link>
            <Link to="/events">
              <Button variant="outline" className="w-full mt-4 sm:mt-0 sm:w-auto text-white border-white hover:bg-white/10 px-8 py-3 text-base font-medium transition-colors">
                Browse Events
              </Button>
            </Link>
          </div>
        </div>

        {/* Testimonials carousel */}
        <div className="mt-20 max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">What Our Members Say</h2>
          <Carousel className="w-full">
            <CarouselContent>
              {testimonials.map((testimonial) => (
                <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/3">
                  <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="h-10 w-10 rounded-full bg-purple-400 flex items-center justify-center text-purple-900 font-medium">
                          {testimonial.avatar}
                        </div>
                        <div>
                          <p className="text-sm italic mb-2">"{testimonial.quote}"</p>
                          <p className="text-xs text-purple-200">{testimonial.name}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center gap-2 mt-4">
              <CarouselPrevious className="relative left-0 right-0 bg-purple-500/20 hover:bg-purple-500/40 border-purple-300/30" />
              <CarouselNext className="relative left-0 right-0 bg-purple-500/20 hover:bg-purple-500/40 border-purple-300/30" />
            </div>
          </Carousel>
        </div>
        
        {/* Registered students section */}
        <div className="mt-16 max-w-4xl mx-auto">
          <div className="bg-purple-700/50 backdrop-blur-sm rounded-xl p-6 border border-purple-500/30">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold flex items-center">
                <Users className="h-5 w-5 mr-2" />
                Registered Members
              </h2>
              <span className="px-3 py-1 bg-purple-500 rounded-full text-sm font-medium">
                20 Students
              </span>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {registeredStudents.map((student) => (
                <div key={student.id} className="flex items-center space-x-3 p-2 rounded-md bg-purple-600/40">
                  <div className="h-8 w-8 rounded-full bg-purple-400 flex items-center justify-center text-xs text-purple-900 font-medium">
                    {student.initials}
                  </div>
                  <div className="text-sm">{student.id}</div>
                </div>
              ))}
              <div className="flex items-center justify-center p-2 rounded-md bg-purple-600/20 border border-dashed border-purple-400">
                <span className="text-sm text-purple-300">+ 12 more</span>
              </div>
            </div>
            
            <div className="mt-6 text-center">
              <p className="text-sm text-purple-200 mb-4">
                All registered students can access their account details on the login page.
                <br />Initial password for new members: <span className="font-mono bg-purple-800/50 px-2 py-1 rounded text-xs">CSI2023!</span>
              </p>
              <Link to="/login">
                <Button variant="outline" className="text-white border-white hover:bg-white/10 text-sm">
                  Member Login
                </Button>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Features section */}
        <div className="mt-20 max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-10">Why Join CSI Learning & Innovation?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-purple-700/20 backdrop-blur-sm p-6 rounded-lg border border-purple-500/30">
              <div className="h-10 w-10 rounded-full bg-purple-500/30 flex items-center justify-center mb-4">
                <Check className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-bold mb-2">Hands-on Workshops</h3>
              <p className="text-purple-200">Learn practical skills from industry experts through our interactive workshops.</p>
            </div>
            <div className="bg-purple-700/20 backdrop-blur-sm p-6 rounded-lg border border-purple-500/30">
              <div className="h-10 w-10 rounded-full bg-purple-500/30 flex items-center justify-center mb-4">
                <Check className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-bold mb-2">Exciting Hackathons</h3>
              <p className="text-purple-200">Test your skills and win prizes in our coding competitions and hackathons.</p>
            </div>
            <div className="bg-purple-700/20 backdrop-blur-sm p-6 rounded-lg border border-purple-500/30">
              <div className="h-10 w-10 rounded-full bg-purple-500/30 flex items-center justify-center mb-4">
                <Check className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-bold mb-2">Networking</h3>
              <p className="text-purple-200">Connect with like-minded tech enthusiasts and build your professional network.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
