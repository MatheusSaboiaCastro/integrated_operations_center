import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button";
import { Edit3Icon, MapPinIcon } from "lucide-react"
import { Sensor } from "@/schemas/sensor.schema";
import { JSX } from "react";

interface CardSensorsProps {
  sensor: Sensor;
  locationName: string;
  badgeStatus?: JSX.Element;
  onEdit: (sensor: Sensor) => void;
}

export const CardSensors = ({ sensor, locationName, badgeStatus, onEdit }: CardSensorsProps) => {
  
  return (
    <Card className="bg-system-surface border-system-neutral/20 shadow-sm">
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-3">
        <div className="flex-1">
          <CardTitle className="text-base font-medium">
            {sensor.description}
          </CardTitle>
          <div className="flex items-center gap-1 mt-2 text-sm text-muted-foreground">
            <MapPinIcon size={14} />
            <span>{locationName}</span>
          </div>
        </div>
        <Button 
          className="bg-system-alert h-8 w-8 p-0" 
          onClick={() => onEdit(sensor)}
        >
          <Edit3Icon size={16} />
        </Button>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Status:</span>
          {badgeStatus}
        </div>
      </CardContent>
    </Card>
  )
}
