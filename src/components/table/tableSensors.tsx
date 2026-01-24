import { useState } from "react";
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
import { Sensor, SensorStatus } from "@/types/sensor";
import { ModalEditSensors } from "../modal/modalEditSensors";
import { CardSensors } from "../cards/cardSensors";

export function TableSensors() {
  const { sensorList, updateSensor } = useSensors();
  const { locationList } = useLocations();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSensor, setSelectedSensor] = useState<Sensor | null>(null);

  const getLocationName = (locationId: string) => {
    const location = locationList.find(loc => loc.id === locationId);
    return location ? location.name : 'Unknown Location';
  }

  const getStatusBadge = (status: string ) => {
    switch (status) {
      case SensorStatus.Online: return <Badge className="bg-system-success text-system-text-badge" >Online</Badge>;
      case SensorStatus.Offline: return <Badge className="bg-system-neutral text-system-text-badge">Offline</Badge>;
      case SensorStatus.Alert: return <Badge className="bg-system-error text-system-text-badge">Alerta</Badge>;
      default: return <Badge variant="outline">Desconhecido</Badge>;
    }
  }

  const handleEditClick = (sensor: Sensor) => {
    setSelectedSensor(sensor);
    setIsModalOpen(true);
  }

  const handleSaveSensor = async (sensor: Sensor) => {
    try {
      await updateSensor(sensor.id, sensor);
    } catch (error) {
      console.error('Erro ao salvar sensor:', error);
    }
  }


  return (
    <>
      <div className="md:hidden space-y-3">
        {sensorList.map((sensor) => (
          <CardSensors
            key={sensor.id}
            sensor={sensor}
            badgeStatus={getStatusBadge(sensor.status)}
            locationName={getLocationName(sensor.locationId)}
            onEdit={handleEditClick}
          />
        ))}
      </div>

      <div className="hidden md:block w-full overflow-x-auto rounded-md border-system-neutral/20 border shadow-sm bg-system-surface">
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
                        <Button className="bg-system-alert" onClick={() => handleEditClick(sensor)}>
                          <Edit3Icon size={16} />
                        </Button>
                      </TableCell>
                  </TableRow>
                ))}
            </TableBody>
        </Table>
      </div>

      <ModalEditSensors
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        sensor={selectedSensor}
        onSave={handleSaveSensor}
      />
    </>
  )
}
