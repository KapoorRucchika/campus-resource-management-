
import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import EventCard from "@/components/EventCard";
import { events } from "@/data/events";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { EventType } from "@/types";

const Events = () => {
  const [filter, setFilter] = useState<"all" | "past" | "upcoming">("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  
  // Filter events based on selection
  const filteredEvents = events.filter(event => {
    const matchesTimeFilter = 
      filter === "all" || 
      (filter === "past" && event.isPast) || 
      (filter === "upcoming" && !event.isPast);
    
    const matchesCategoryFilter = 
      categoryFilter === "all" || 
      event.category === categoryFilter;
    
    return matchesTimeFilter && matchesCategoryFilter;
  });

  const categories = ["all", ...Array.from(new Set(events.map(event => event.category)))];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="bg-purple-700 text-white py-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold">CSI Club Events</h1>
          <p className="mt-2">Discover all past and upcoming CSI activities</p>
        </div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Tabs defaultValue="all" className="w-full" onValueChange={(value) => setFilter(value as "all" | "past" | "upcoming")}>
            <TabsList className="grid w-full md:w-auto grid-cols-3">
              <TabsTrigger value="all">All Events</TabsTrigger>
              <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
              <TabsTrigger value="past">Past Events</TabsTrigger>
            </TabsList>
          </Tabs>
          
          <div className="mt-4 flex flex-wrap gap-2">
            <div className="text-sm font-medium mr-2 mt-1">Categories:</div>
            {categories.map((category) => (
              <Button
                key={category}
                variant={categoryFilter === category ? "default" : "outline"}
                size="sm"
                onClick={() => setCategoryFilter(category)}
                className={categoryFilter === category ? "bg-purple-600 hover:bg-purple-700" : ""}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </Button>
            ))}
          </div>
        </div>
        
        {filteredEvents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-xl text-gray-500">No events found for the selected filters.</p>
          </div>
        )}
      </div>
      
      <footer className="mt-auto bg-purple-700 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-xl font-bold text-white mb-4">CSI Learning & Innovation Hub</h3>
          <p className="mb-4">Join our community of tech innovators and learners</p>
          <p className="text-sm">&copy; {new Date().getFullYear()} CSI Learning & Innovation. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Events;
