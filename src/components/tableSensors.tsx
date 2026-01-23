import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { Button } from "@/components/ui/button";

import { useSensors } from "@/hooks/useSensors"
import { useLocations } from "@/hooks/useLocations";
import {
  Edit3Icon,
} from "lucide-react"
import { Badge } from "@/components/ui/badge";
import { SensorStatus } from "@/schemas/sensor.schema";

export function TableSensors() {
  const { sensorList, isLoading, error } = useSensors();
  const { locationList, isLoading: isLoadingLocations, error: errorLocations } = useLocations();

  const getLocationName = (locationId: string) => {
    const location = locationList.find(loc => loc.id === locationId);
    return location ? location.name : 'Unknown Location';
  }

  const getStatusBadge = (status: string ) => {
    switch (status) {
      case SensorStatus.Online: return <Badge className="bg-system-success text-system-text_badge" >Online</Badge>;
      case SensorStatus.Offline: return <Badge className="bg-system-neutral text-system-text_badge">Offline</Badge>;
      case SensorStatus.Alert: return <Badge className="bg-system-error text-system-text_badge">Alerta</Badge>;
      default: return <Badge variant="outline">Desconhecido</Badge>;
    }
  }


  return (
    <div className="w-full overflow-x-auto rounded-md border shadow-sm">
        <Table className="min-w-full text-sm">
            <TableHeader>
                <TableRow>
                    <TableHead className="min-w-[100px]">Nome</TableHead>
                    <TableHead>Localização</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Ação</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {sensorList.map((sensor) => (
                  <TableRow key={sensor.id}>
                      <TableCell className="font-medium">{sensor.description}</TableCell>
                      <TableCell>{getLocationName(sensor.locationId)}</TableCell>
                      <TableCell>{getStatusBadge(sensor.status)}</TableCell>
                      <TableCell className="text-right">
                        <Button className="bg-system-alert" onClick={() => console.log(`Edit sensor ${sensor.id}`)}>
                          <Edit3Icon size={16}  />
                        </Button>
                      </TableCell>
                  </TableRow>
                ))}
            </TableBody>
        </Table>
    </div>
  )
}
