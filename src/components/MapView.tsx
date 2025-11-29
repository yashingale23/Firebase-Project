import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Target } from "lucide-react";
import { toast } from "sonner";

interface MapViewProps {
  onLocationSet: (type: 'pickup' | 'drop', coords: [number, number]) => void;
  pickupLocation: [number, number] | null;
  dropLocation: [number, number] | null;
}

const MapView = ({ onLocationSet, pickupLocation, dropLocation }: MapViewProps) => {
  const [mode, setMode] = useState<'pickup' | 'drop'>('pickup');

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    // Simulated coordinates for Bengaluru (12.9716° N, 77.5946° E)
    const lat = 12.9716 - (y - 50) * 0.01;
    const lng = 77.5946 + (x - 50) * 0.01;
    
    onLocationSet(mode, [lat, lng]);
    
    if (mode === 'pickup') {
      setMode('drop');
      toast.info("Now tap to set your destination");
    } else {
      toast.success("Destination set!");
    }
  };

  return (
    <div className="space-y-4">
      {/* Mode Toggle */}
      <div className="flex gap-2 p-4">
        <Button
          variant={mode === 'pickup' ? 'default' : 'outline'}
          onClick={() => setMode('pickup')}
          className="flex-1"
        >
          <MapPin className="w-4 h-4 mr-2" />
          Set Pickup
        </Button>
        <Button
          variant={mode === 'drop' ? 'default' : 'outline'}
          onClick={() => setMode('drop')}
          className="flex-1"
        >
          <Target className="w-4 h-4 mr-2" />
          Set Destination
        </Button>
      </div>

      {/* Map Canvas */}
      <div 
        onClick={handleMapClick}
        className="relative h-[400px] bg-gradient-to-br from-secondary to-muted rounded-lg cursor-crosshair overflow-hidden"
      >
        {/* Background Map Grid */}
        <div className="absolute inset-0 opacity-20">
          <div className="grid grid-cols-8 grid-rows-8 h-full w-full">
            {Array.from({ length: 64 }).map((_, i) => (
              <div key={i} className="border border-muted-foreground/20" />
            ))}
          </div>
        </div>

        {/* Bengaluru Label */}
        <div className="absolute top-4 left-4 bg-card/90 backdrop-blur px-3 py-1.5 rounded-full text-sm font-medium">
          📍 Bengaluru
        </div>

        {/* Instructions */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-card/90 backdrop-blur px-4 py-2 rounded-full text-sm">
          {!pickupLocation && "Tap to set pickup location"}
          {pickupLocation && !dropLocation && "Tap to set destination"}
          {pickupLocation && dropLocation && "Locations set ✓"}
        </div>

        {/* Pickup Pin */}
        {pickupLocation && (
          <div 
            className="absolute w-8 h-8 -translate-x-1/2 -translate-y-full"
            style={{
              left: `${50 + (pickupLocation[1] - 77.5946) * 100}%`,
              top: `${50 - (pickupLocation[0] - 12.9716) * 100}%`
            }}
          >
            <MapPin className="w-8 h-8 text-primary fill-primary drop-shadow-lg" />
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-2 py-0.5 rounded text-xs whitespace-nowrap">
              Pickup
            </div>
          </div>
        )}

        {/* Drop Pin */}
        {dropLocation && (
          <div 
            className="absolute w-8 h-8 -translate-x-1/2 -translate-y-full"
            style={{
              left: `${50 + (dropLocation[1] - 77.5946) * 100}%`,
              top: `${50 - (dropLocation[0] - 12.9716) * 100}%`
            }}
          >
            <Target className="w-8 h-8 text-accent fill-accent drop-shadow-lg" />
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground px-2 py-0.5 rounded text-xs whitespace-nowrap">
              Destination
            </div>
          </div>
        )}

        {/* Connection Line */}
        {pickupLocation && dropLocation && (
          <svg className="absolute inset-0 pointer-events-none">
            <line
              x1={`${50 + (pickupLocation[1] - 77.5946) * 100}%`}
              y1={`${50 - (pickupLocation[0] - 12.9716) * 100}%`}
              x2={`${50 + (dropLocation[1] - 77.5946) * 100}%`}
              y2={`${50 - (dropLocation[0] - 12.9716) * 100}%`}
              stroke="hsl(var(--primary))"
              strokeWidth="2"
              strokeDasharray="5,5"
              opacity="0.6"
            />
          </svg>
        )}
      </div>
    </div>
  );
};

export default MapView;
