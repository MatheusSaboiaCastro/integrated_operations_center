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
    <Card className="text-system-text-badge h-full gap-1 py-3 md:gap-4 md:py-4 lg:gap-6 lg:py-6" style={{ backgroundColor }}>
        <CardHeader className="text-sm md:text-base lg:text-lg font-bold text-center flex justify-between items-center gap-2 px-3 py-0 md:px-4 lg:px-6">
            <CardTitle className="text-sm md:text-base lg:text-lg">
                {title}                
            </CardTitle>   
            <Icon className="h-4 w-4 md:h-5 md:w-5 lg:h-6 lg:w-6" />         
        </CardHeader>
        <CardContent className="text-2xl md:text-3xl lg:text-5xl font-semibold text-center px-3 py-0 md:px-4 lg:px-6">
            {value.toString().replace('.', ',')} {unit}
        </CardContent>
    </Card>    
  );
}