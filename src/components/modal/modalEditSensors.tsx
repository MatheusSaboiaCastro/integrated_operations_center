import { useState, useEffect } from "react";
import { Sensor, SensorType, SensorStatus } from "@/types/sensor";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { CalendarIcon, CheckCircle2 } from "lucide-react";
import { useLocations } from "@/hooks/useLocations";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

interface ModalEditSensorsProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    sensor: Sensor | null;
    onSave: (sensor: Sensor) => void;
}

export const ModalEditSensors = ({ open, onOpenChange, sensor, onSave }: ModalEditSensorsProps) => {
    const { locationList } = useLocations();
    const [formData, setFormData] = useState<Partial<Sensor>>({
        type: SensorType.Temperature,
        locationId: "",
        status: SensorStatus.Online,
        unit: "",
        installedDate: new Date(),
        description: "",
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [showSuccessAlert, setShowSuccessAlert] = useState(false);

    useEffect(() => {
        if (sensor) {
            setFormData({
                ...sensor,
                installedDate: new Date(sensor.installedDate),
            });
        } else {
            setFormData({
                type: SensorType.Temperature,
                locationId: "",
                status: SensorStatus.Online,
                unit: "",
                installedDate: new Date(),
                description: "",
            });
        }
        setErrors({});
    }, [sensor, open]);

    const validateForm = (): boolean => {
        const newErrors: Record<string, string> = {};

        if (!formData.type) {
            newErrors.type = "Tipo do sensor é obrigatório";
        }

        if (!formData.locationId) {
            newErrors.locationId = "Localização é obrigatória";
        }

        if (!formData.status) {
            newErrors.status = "Status é obrigatório";
        }

        if (!formData.unit || formData.unit.trim() === "") {
            newErrors.unit = "Unidade é obrigatória";
        }

        if (!formData.installedDate) {
            newErrors.installedDate = "Data de instalação é obrigatória";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSave = () => {
        if (!validateForm()) {
            return;
        }

        const sensorToSave: Sensor = {
            id: sensor?.id || crypto.randomUUID(),
            type: formData.type as SensorType,
            locationId: formData.locationId as string,
            status: formData.status as SensorStatus,
            unit: formData.unit as string,
            installedDate: formData.installedDate as Date,
            description: formData.description,
        };

        onSave(sensorToSave);
        setShowSuccessAlert(true);
        
        setTimeout(() => {
            setShowSuccessAlert(false);
            onOpenChange(false);
        }, 2000);
    };

    const handleInputChange = (field: keyof Sensor, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[field];
                return newErrors;
            });
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="w-[95vw] max-w-[500px] max-h-[90vh] overflow-y-auto bg-system-surface text-system-text-primary border-system-neutral/20">
                <DialogHeader>
                    <DialogTitle className="text-system-text-primary text-lg md:text-xl">
                        {sensor ? "Editar Sensor" : "Adicionar Sensor"}
                    </DialogTitle>
                    <DialogDescription className="text-system-text-secondary text-sm">
                        {sensor 
                            ? "Edite as informações do sensor abaixo." 
                            : "Preencha as informações do novo sensor."}
                    </DialogDescription>
                </DialogHeader>

                <div className="grid gap-3 md:gap-4 py-2 md:py-4">
                    <div className="grid gap-1.5 md:gap-2">
                        <Label htmlFor="description" className="text-system-text-primary text-sm md:text-base">Nome</Label>
                        <Input
                            id="description"
                            value={formData.description || ""}
                            onChange={(e) => handleInputChange("description", e.target.value)}
                            placeholder="Nome opcional do sensor"
                            className="bg-system-surface text-system-text-primary border-system-neutral/20 h-9 md:h-10 text-sm md:text-base"
                        />
                    </div>
                    
                    <div className="grid gap-1.5 md:gap-2">
                        <Label htmlFor="type" className="text-system-text-primary text-sm md:text-base">
                            Tipo <span className="text-system-error">*</span>
                        </Label>
                        <Select
                            value={formData.type}
                            onValueChange={(value) => handleInputChange("type", value as SensorType)}
                        >
                            <SelectTrigger id="type" className={`bg-system-surface text-system-text-primary border-system-neutral/20 h-9 md:h-10 text-sm md:text-base ${errors.type ? "border-system-error" : ""}`}>
                                <SelectValue placeholder="Selecione o tipo" />
                            </SelectTrigger>
                            <SelectContent className="bg-system-surface text-system-text-primary border-system-neutral/20">
                                <SelectItem value={SensorType.Temperature}>
                                    Temperatura
                                </SelectItem>
                            </SelectContent>
                        </Select>
                        {errors.type && (
                            <span className="text-xs text-system-error">{errors.type}</span>
                        )}
                    </div>

                    <div className="grid gap-1.5 md:gap-2">
                        <Label htmlFor="locationId" className="text-system-text-primary text-sm md:text-base">
                            Localização <span className="text-system-error">*</span>
                        </Label>
                        <Select
                            value={formData.locationId}
                            onValueChange={(value) => handleInputChange("locationId", value)}
                        >
                            <SelectTrigger id="locationId" className={`bg-system-surface text-system-text-primary border-system-neutral/20 h-9 md:h-10 text-sm md:text-base ${errors.locationId ? "border-system-error" : ""}`}>
                                <SelectValue placeholder="Selecione a localização" />
                            </SelectTrigger>
                            <SelectContent className="bg-system-surface text-system-text-primary border-system-neutral/20">
                                {locationList.map((location) => (
                                    <SelectItem key={location.id} value={location.id}>
                                        {location.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        {errors.locationId && (
                            <span className="text-xs text-system-error">{errors.locationId}</span>
                        )}
                    </div>

                    <div className="grid gap-1.5 md:gap-2">
                        <Label htmlFor="status" className="text-system-text-primary text-sm md:text-base">
                            Status <span className="text-system-error">*</span>
                        </Label>
                        <Select
                            value={formData.status}
                            onValueChange={(value) => handleInputChange("status", value as SensorStatus)}
                        >
                            <SelectTrigger id="status" className={`bg-system-surface text-system-text-primary border-system-neutral/20 h-9 md:h-10 text-sm md:text-base ${errors.status ? "border-system-error" : ""}`}>
                                <SelectValue placeholder="Selecione o status" />
                            </SelectTrigger>
                            <SelectContent className="bg-system-surface text-system-text-primary border-system-neutral/20">
                                <SelectItem value={SensorStatus.Online}>Online</SelectItem>
                                <SelectItem value={SensorStatus.Offline}>Offline</SelectItem>
                                <SelectItem value={SensorStatus.Alert}>Alerta</SelectItem>
                            </SelectContent>
                        </Select>
                        {errors.status && (
                            <span className="text-xs text-system-error">{errors.status}</span>
                        )}
                    </div>

                    <div className="grid gap-1.5 md:gap-2">
                        <Label htmlFor="unit" className="text-system-text-primary text-sm md:text-base">
                            Unidade <span className="text-system-error">*</span>
                        </Label>
                        <Input
                            id="unit"
                            value={formData.unit}
                            onChange={(e) => handleInputChange("unit", e.target.value)}
                            placeholder="Ex: °C, %, m³/h"
                            className={`bg-system-surface text-system-text-primary border-system-neutral/20 h-9 md:h-10 text-sm md:text-base ${errors.unit ? "border-system-error" : ""}`}
                        />
                        {errors.unit && (
                            <span className="text-xs text-system-error">{errors.unit}</span>
                        )}
                    </div>

                    <div className="grid gap-1.5 md:gap-2">
                        <Label htmlFor="installedDate" className="text-system-text-primary text-sm md:text-base">
                            Data de Instalação <span className="text-system-error">*</span>
                        </Label>
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                    variant="outline"
                                    className={`w-full justify-start text-left font-normal bg-system-surface text-system-text-primary border-system-neutral/20 hover:bg-system-surface/80 h-9 md:h-10 text-sm md:text-base ${!formData.installedDate && "text-system-text-secondary"} ${errors.installedDate ? "border-system-error" : ""}`}
                                >
                                    <CalendarIcon className="mr-2 h-3 w-3 md:h-4 md:w-4" />
                                    {formData.installedDate ? (
                                        format(formData.installedDate, "PPP", { locale: ptBR })
                                    ) : (
                                        <span>Selecione a data</span>
                                    )}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0 bg-system-surface border-system-neutral/20" align="start">
                                <Calendar
                                    mode="single"
                                    selected={formData.installedDate}
                                    onSelect={(date) => handleInputChange("installedDate", date)}
                                    initialFocus
                                    className="bg-system-surface text-system-text-primary rounded-md"
                                />
                            </PopoverContent>
                        </Popover>
                        {errors.installedDate && (
                            <span className="text-xs text-system-error">{errors.installedDate}</span>
                        )}
                    </div>                    
                </div>

                {showSuccessAlert && (
                    <Alert className="bg-system-success/10 text-system-success border-system-success/20">
                        <CheckCircle2 className="h-4 w-4 text-system-success" />
                        <AlertTitle className="text-system-success text-sm md:text-base">Sucesso!</AlertTitle>
                        <AlertDescription className="text-system-text-primary text-xs md:text-sm">
                            Sensor {sensor ? "atualizado" : "criado"} com sucesso.
                        </AlertDescription>
                    </Alert>
                )}

                <DialogFooter className="flex-col sm:flex-row gap-2 sm:gap-0">
                    <Button
                        variant="outline"
                        onClick={() => onOpenChange(false)}
                        className="w-full sm:w-auto h-9 md:h-10 text-sm md:text-base"
                    >
                        Cancelar
                    </Button>
                    <Button 
                        onClick={handleSave}
                        className="w-full sm:w-auto h-9 md:h-10 text-sm md:text-base"
                    >
                        Salvar
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}