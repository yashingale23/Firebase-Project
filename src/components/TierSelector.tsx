import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, Package, Crown } from "lucide-react";

interface TierSelectorProps {
  pickupLocation: [number, number];
  dropLocation: [number, number];
  onSelectTier: (tier: string) => void;
  selectedTier: string | null;
}

const TierSelector = ({ pickupLocation, dropLocation, onSelectTier, selectedTier }: TierSelectorProps) => {
  // Calculate distance (simplified)
  const distance = Math.sqrt(
    Math.pow(dropLocation[0] - pickupLocation[0], 2) +
    Math.pow(dropLocation[1] - pickupLocation[1], 2)
  ) * 100; // Convert to km approximation

  const tiers = [
    {
      id: 'economy',
      name: 'Economy',
      icon: Users,
      capacity: '1-2 passengers',
      luggage: '1 small bag',
      baseRate: 299,
      perKm: 45,
      color: 'text-primary',
    },
    {
      id: 'standard',
      name: 'Standard',
      icon: Package,
      capacity: '2-3 passengers',
      luggage: '2 bags',
      baseRate: 499,
      perKm: 65,
      color: 'text-primary',
    },
    {
      id: 'premium',
      name: 'Premium',
      icon: Crown,
      capacity: '3-4 passengers',
      luggage: '3 bags + priority',
      baseRate: 799,
      perKm: 95,
      color: 'text-accent',
    },
  ];

  return (
    <div className="space-y-4">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Select Your Flight</h2>
        <p className="text-muted-foreground">
          Distance: {distance.toFixed(1)} km • Est. flight time: {Math.ceil(distance * 0.8)} min
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {tiers.map((tier) => {
          const fare = tier.baseRate + Math.ceil(distance * tier.perKm);
          const Icon = tier.icon;
          const isSelected = selectedTier === tier.id;

          return (
            <Card
              key={tier.id}
              className={`p-4 cursor-pointer transition-all hover:shadow-lg ${
                isSelected ? 'ring-2 ring-primary shadow-lg' : ''
              }`}
              onClick={() => onSelectTier(tier.id)}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Icon className={`w-5 h-5 ${tier.color}`} />
                      <h3 className="font-bold text-lg">{tier.name}</h3>
                    </div>
                    {tier.id === 'premium' && (
                      <Badge variant="secondary" className="text-xs">
                        Most Popular
                      </Badge>
                    )}
                  </div>
                  {isSelected && (
                    <Badge className="bg-success text-white">Selected</Badge>
                  )}
                </div>

                <div className="space-y-1 text-sm text-muted-foreground">
                  <p>👥 {tier.capacity}</p>
                  <p>🧳 {tier.luggage}</p>
                </div>

                <div className="pt-2 border-t">
                  <div className="text-sm text-muted-foreground mb-1">
                    Base: ₹{tier.baseRate} + ₹{tier.perKm}/km
                  </div>
                  <div className="flex items-end justify-between">
                    <span className="text-2xl font-bold text-primary">
                      ₹{fare}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      estimated
                    </span>
                  </div>
                </div>

                <Button
                  variant={isSelected ? 'default' : 'outline'}
                  className="w-full"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectTier(tier.id);
                  }}
                >
                  {isSelected ? 'Selected' : 'Select'}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default TierSelector;
