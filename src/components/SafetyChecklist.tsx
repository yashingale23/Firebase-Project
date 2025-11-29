import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { AlertCircle } from "lucide-react";

interface SafetyChecklistProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

const SafetyChecklist = ({ open, onClose, onConfirm }: SafetyChecklistProps) => {
  const [checks, setChecks] = useState({
    clearSpace: false,
    noObstacles: false,
    permission: false,
    weather: false,
  });

  const allChecked = Object.values(checks).every(Boolean);

  const checklistItems = [
    {
      id: 'clearSpace',
      label: 'Clear 10m x 10m landing space available',
      description: 'No trees, wires, or structures overhead'
    },
    {
      id: 'noObstacles',
      label: 'Area is free of people and obstacles',
      description: 'Safe zone secured for landing'
    },
    {
      id: 'permission',
      label: 'I have permission to use this location',
      description: 'Private property or authorized public space'
    },
    {
      id: 'weather',
      label: 'Weather conditions are safe',
      description: 'No heavy rain, high winds, or fog'
    },
  ];

  const handleConfirm = () => {
    if (allChecked) {
      onConfirm();
      setChecks({
        clearSpace: false,
        noObstacles: false,
        permission: false,
        weather: false,
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-warning" />
            Landing Safety Checklist
          </DialogTitle>
          <DialogDescription>
            Please confirm the following safety requirements for your pickup location.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {checklistItems.map((item) => (
            <div key={item.id} className="flex items-start gap-3">
              <Checkbox
                id={item.id}
                checked={checks[item.id as keyof typeof checks]}
                onCheckedChange={(checked) =>
                  setChecks((prev) => ({ ...prev, [item.id]: checked as boolean }))
                }
                className="mt-1"
              />
              <div className="space-y-0.5">
                <label
                  htmlFor={item.id}
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                >
                  {item.label}
                </label>
                <p className="text-xs text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <DialogFooter className="flex-col sm:flex-row gap-2">
          <Button variant="outline" onClick={onClose} className="w-full sm:w-auto">
            Change Location
          </Button>
          <Button
            onClick={handleConfirm}
            disabled={!allChecked}
            className="w-full sm:w-auto"
          >
            Confirm Safe Landing Area
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default SafetyChecklist;
