
import React from "react";
import Hero from "@/components/Hero";
import EventCard from "@/components/EventCard";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { events } from "@/data/events";

const Index = () => {
  // Get the most recent events
  const featuredEvents = events
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <Hero />
      
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-college-navy">Featured Events</h2>
            <p className="text-gray-600 mt-2">Discover what's happening on campus</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Link to="/events">
              <Button className="bg-college-navy hover:bg-college-navy/90">
                View All Events
              </Button>
            </Link>
          </div>
        </div>
      </section>
      
      <footer className="bg-college-navy text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-xl font-bold text-college-gold mb-4">College Chronicle Connect</h3>
          <p className="mb-4">Stay connected with campus events and activities</p>
          <p className="text-sm">&copy; {new Date().getFullYear()} College Chronicle. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
