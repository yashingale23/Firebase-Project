import { useState } from "react";
import { MapPin, Navigation, Clock, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import MapView from "@/components/MapView";
import TierSelector from "@/components/TierSelector";
import SafetyChecklist from "@/components/SafetyChecklist";
import BookingConfirmation from "@/components/BookingConfirmation";
import { toast } from "sonner";

const Index = () => {
  const [pickupLocation, setPickupLocation] = useState<[number, number] | null>(null);
  const [dropLocation, setDropLocation] = useState<[number, number] | null>(null);
  const [showSafetyCheck, setShowSafetyCheck] = useState(false);
  const [safetyConfirmed, setSafetyConfirmed] = useState(false);
  const [selectedTier, setSelectedTier] = useState<string | null>(null);
  const [bookingId, setBookingId] = useState<string | null>(null);

  const handleLocationSet = (type: 'pickup' | 'drop', coords: [number, number]) => {
    if (type === 'pickup') {
      setPickupLocation(coords);
      setShowSafetyCheck(true);
    } else {
      setDropLocation(coords);
    }
  };

  const handleSafetyConfirm = () => {
    setSafetyConfirmed(true);
    setShowSafetyCheck(false);
    toast.success("Pickup location verified");
  };

  const handleBookNow = () => {
    if (!pickupLocation || !dropLocation || !selectedTier) {
      toast.error("Please set both locations and select a tier");
      return;
    }
    
    const id = `FLY${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    setBookingId(id);
    toast.success("Booking confirmed!");
  };

  if (bookingId) {
    return <BookingConfirmation bookingId={bookingId} tier={selectedTier!} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-start to-sky-end">
      {/* Header */}
      <header className="bg-card/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Navigation className="w-8 h-8 text-primary" />
              <h1 className="text-2xl font-bold text-foreground">SkyTaxi</h1>
            </div>
            <Button variant="outline" size="sm">
              <Shield className="w-4 h-4 mr-2" />
              Safety Info
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6 space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-card rounded-lg p-4 text-center">
            <Clock className="w-6 h-6 text-primary mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">Avg. Time</p>
            <p className="text-lg font-bold">12 min</p>
          </div>
          <div className="bg-card rounded-lg p-4 text-center">
            <MapPin className="w-6 h-6 text-primary mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">Coverage</p>
            <p className="text-lg font-bold">Bengaluru</p>
          </div>
          <div className="bg-card rounded-lg p-4 text-center">
            <Navigation className="w-6 h-6 text-success mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">Available</p>
            <p className="text-lg font-bold">24/7</p>
          </div>
        </div>

        {/* Map Section */}
        <div className="bg-card rounded-xl shadow-lg overflow-hidden">
          <MapView 
            onLocationSet={handleLocationSet}
            pickupLocation={pickupLocation}
            dropLocation={dropLocation}
          />
        </div>

        {/* Tier Selection */}
        {pickupLocation && dropLocation && safetyConfirmed && (
          <TierSelector 
            pickupLocation={pickupLocation}
            dropLocation={dropLocation}
            onSelectTier={setSelectedTier}
            selectedTier={selectedTier}
          />
        )}

        {/* Book Button */}
        {selectedTier && (
          <Button 
            onClick={handleBookNow}
            className="w-full h-14 text-lg font-semibold"
            size="lg"
          >
            Book Now
          </Button>
        )}
      </div>

      {/* Safety Checklist Modal */}
      <SafetyChecklist 
        open={showSafetyCheck}
        onClose={() => setShowSafetyCheck(false)}
        onConfirm={handleSafetyConfirm}
      />
    </div>
  );
};

export default Index;
