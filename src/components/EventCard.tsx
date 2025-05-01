
import React from "react";
import { EventType } from "@/types";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "lucide-react";

interface EventCardProps {
  event: EventType;
}

const EventCard: React.FC<EventCardProps> = ({ event }) => {
  // Format date for display
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(date);
  };

  // Get category color
  const getCategoryColor = (category: string) => {
    switch (category) {
      case "academic":
        return "bg-blue-500";
      case "cultural":
        return "bg-purple-500";
      case "sports":
        return "bg-green-500";
      case "workshop":
        return "bg-orange-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 h-full flex flex-col">
      <div className="relative h-48 overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute top-2 right-2">
          <Badge className={`${getCategoryColor(event.category)} text-white`}>
            {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
          </Badge>
        </div>
        {event.isPast && (
          <div className="absolute top-0 left-0 bg-black bg-opacity-60 text-white px-3 py-1">
            Past Event
          </div>
        )}
      </div>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-bold">{event.title}</CardTitle>
        <CardDescription className="flex items-center text-sm text-gray-500">
          <Calendar className="h-4 w-4 mr-1" />
          {formatDate(event.date)}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-sm text-gray-600 line-clamp-3">{event.description}</p>
      </CardContent>
      <CardFooter className="pt-2 border-t">
        <p className="text-xs text-gray-500">{event.location}</p>
      </CardFooter>
    </Card>
  );
};

export default EventCard;
