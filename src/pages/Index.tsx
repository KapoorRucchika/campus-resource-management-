
import React from "react";
import Hero from "@/components/Hero";
import EventCard from "@/components/EventCard";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { events } from "@/data/events";
import { Card, CardContent } from "@/components/ui/card";

const Index = () => {
  // Get the most recent events
  const featuredEvents = events
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <Hero />
      
      <section className="py-16 bg-gradient-to-b from-purple-900 to-purple-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-white">Featured Events</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto my-4"></div>
            <p className="text-purple-200 mt-2 max-w-2xl mx-auto">
              Discover upcoming workshops, hackathons, and learning opportunities
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Link to="/events">
              <Button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-md shadow-lg hover:shadow-xl transition-all">
                View All Events
              </Button>
            </Link>
          </div>
        </div>
      </section>
      
      <section className="py-16 bg-purple-800 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-gradient-to-br from-purple-700 to-purple-900 border-purple-500/30">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4 text-center">Join Our Innovation Community</h2>
                <p className="mb-6 text-center text-purple-200">
                  Ready to take your tech skills to the next level? Be part of our thriving community 
                  with 20+ members already enjoying exclusive benefits.
                </p>
                <div className="flex justify-center">
                  <Link to="/login">
                    <Button className="bg-white text-purple-700 hover:bg-purple-100 px-8 py-3 shadow-lg hover:shadow-xl transition-all">
                      Register Now
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      
      <footer className="bg-purple-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-xl font-bold text-white mb-4">CSI Learning & Innovation Hub</h3>
          <p className="mb-4">Join our community of tech innovators and learners</p>
          <p className="text-sm">&copy; {new Date().getFullYear()} CSI Learning & Innovation. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
