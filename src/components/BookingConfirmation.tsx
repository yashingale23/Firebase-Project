import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  CheckCircle2,
  Clock,
  MapPin,
  Navigation,
  Plane,
  Star,
} from "lucide-react";

interface BookingConfirmationProps {
  bookingId: string;
  tier: string;
}

const BookingConfirmation = ({ bookingId, tier }: BookingConfirmationProps) => {
  const [status, setStatus] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);

  const statuses = [
    { label: "Searching", icon: Clock, color: "text-primary" },
    { label: "Assigned", icon: CheckCircle2, color: "text-success" },
    { label: "Approaching", icon: Navigation, color: "text-primary" },
    { label: "Boarding", icon: MapPin, color: "text-warning" },
    { label: "In Flight", icon: Plane, color: "text-accent" },
    { label: "Completed", icon: CheckCircle2, color: "text-success" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setStatus((prev) => {
        if (prev < statuses.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          setTimeout(() => setShowFeedback(true), 1000);
          return prev;
        }
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const CurrentIcon = statuses[status].icon;

  if (showFeedback) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sky-start to-sky-end flex items-center justify-center p-4">
        <Card className="max-w-md w-full p-8 text-center space-y-6">
          <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10 text-success" />
          </div>
          
          <div>
            <h2 className="text-2xl font-bold mb-2">Trip Completed!</h2>
            <p className="text-muted-foreground">How was your flight?</p>
          </div>

          <div className="flex gap-2 justify-center">
            {[1, 2, 3, 4, 5].map((rating) => (
              <Button
                key={rating}
                variant="outline"
                size="lg"
                className="w-12 h-12 p-0"
              >
                <Star className="w-5 h-5" />
              </Button>
            ))}
          </div>

          <div className="pt-4 space-y-2">
            <Button className="w-full" onClick={() => window.location.reload()}>
              Book Another Flight
            </Button>
            <Button variant="outline" className="w-full">
              View Receipt
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-start to-sky-end flex items-center justify-center p-4">
      <Card className="max-w-md w-full p-8 space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto animate-pulse">
            <CurrentIcon className={`w-10 h-10 ${statuses[status].color}`} />
          </div>
          <h2 className="text-2xl font-bold">Booking Confirmed</h2>
          <p className="text-muted-foreground">Booking ID: {bookingId}</p>
        </div>

        {/* Progress */}
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="font-medium">{statuses[status].label}</span>
              <span className="text-muted-foreground">
                {Math.round((status / (statuses.length - 1)) * 100)}%
              </span>
            </div>
            <Progress value={(status / (statuses.length - 1)) * 100} />
          </div>

          {/* Status Timeline */}
          <div className="space-y-3">
            {statuses.map((s, index) => {
              const Icon = s.icon;
              const isCompleted = index <= status;
              const isCurrent = index === status;

              return (
                <div
                  key={s.label}
                  className={`flex items-center gap-3 transition-all ${
                    isCompleted ? "opacity-100" : "opacity-30"
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      isCurrent
                        ? "bg-primary text-primary-foreground"
                        : isCompleted
                        ? "bg-success text-white"
                        : "bg-muted"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <p className={`font-medium ${isCurrent ? "text-foreground" : ""}`}>
                      {s.label}
                    </p>
                    {isCurrent && (
                      <p className="text-xs text-muted-foreground">
                        {status === 0 && "Finding available aircraft..."}
                        {status === 1 && "Flight FLY-X42 assigned"}
                        {status === 2 && "ETA: 3 minutes"}
                        {status === 3 && "Please board the aircraft"}
                        {status === 4 && "Enjoy your flight!"}
                        {status === 5 && "Thank you for flying with us"}
                      </p>
                    )}
                  </div>
                  {isCompleted && <CheckCircle2 className="w-5 h-5 text-success" />}
                </div>
              );
            })}
          </div>
        </div>

        {/* Details */}
        <div className="bg-muted rounded-lg p-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Vehicle Tier</span>
            <span className="font-medium capitalize">{tier}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Estimated Fare</span>
            <span className="font-medium">₹{Math.floor(Math.random() * 500) + 500}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Flight Time</span>
            <span className="font-medium">{Math.floor(Math.random() * 10) + 8} min</span>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-2">
          <Button variant="outline" className="w-full" disabled={status < 5}>
            Cancel Booking
          </Button>
          <p className="text-xs text-center text-muted-foreground">
            Free cancellation up to 5 min before arrival
          </p>
        </div>
      </Card>
    </div>
  );
};

export default BookingConfirmation;
