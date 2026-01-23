import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LucideIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: number;
  backgroundColor: string;
  unit: string;
  icon: LucideIcon;
}

export const CardMetrics = ({
    title,
    value,
    backgroundColor,
    unit,
    icon: Icon
}: MetricCardProps) => {
  return (
    <Card className="text-system-text-badge" style={{ backgroundColor }}>
        <CardHeader className="text-lg font-bold text-center flex justify-between items-center">
            <CardTitle>
                {title}                
            </CardTitle>   
            <Icon className="h-6 w-6" />         
        </CardHeader>
        <CardContent className="text-5xl font-semibold text-center">
            {value.toString().replace('.', ',')} {unit}
        </CardContent>
    </Card>    
  );
}