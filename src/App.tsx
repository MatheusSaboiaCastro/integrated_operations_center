import React, { useEffect, useState, useContext } from 'react';
import Header from '@/components/header/header';
import { LineChart } from '@/components/charts/chartLine';
import { ChartDonut } from '@/components/charts/chartDonut';
import { TableSensors } from '@/components/table/tableSensors';
import { useSensorsMetrics } from '@/hooks/useSensors';
import { useColors } from '@/hooks/useColors';
import { ChartData } from 'chart.js/dist/types/index';
import { useHistories } from '@/hooks/useHistories';
import { CardMetrics } from '@/components/cards/cardMetrics';
import { CardSkeleton } from '@/components/cards/cardSkeleton';
import { ChartSkeleton } from '@/components/charts/chartSkeleton';
import { TableSkeleton } from '@/components/table/tableSkeleton';
import { DashboardContext } from '@/contexts/dashboardContext';
import { Thermometer, Cpu, AlertTriangle, LucideIcon } from "lucide-react";

function App() {
  const { isLoading } = useContext(DashboardContext);
  const { metrics } = useSensorsMetrics();
  const { last7DaysAverage } = useHistories();
  const colors = useColors();
  const [averageTemp, setAverageTemp] = useState<number>(0);

  const dataDonut: ChartData<'doughnut'> = {
    labels: ['Online', 'Offline', 'Alerta'],
    datasets: [
      {
        data: [metrics.online, metrics.offline, metrics.alert],
        backgroundColor: [
          colors.success,
          colors.neutral,
          colors.error,
        ],
      },
    ],
  };

  const getColorByTemperature = (temp: number): string => {
    if (temp < 20) return 'rgba(79, 158, 234, 1)';   
    if (temp < 24) return 'rgba(45, 183, 164, 1)';   
    if (temp < 28) return 'rgba(255, 193, 7, 1)';    
    return 'rgba(227, 108, 57, 1)';                  
  };

  const createTemperatureGradient = (context: any) => {
    const chart = context.chart;
    const {ctx, chartArea} = chart;
    if (!chartArea) return 'rgba(75, 192, 192, 0.2)';
    
    const gradient = ctx.createLinearGradient(0, chartArea.bottom, 0, chartArea.top);
    gradient.addColorStop(0, 'rgba(79, 158, 234, 0.3)');      // Azul - Frio
    gradient.addColorStop(0.33, 'rgba(45, 183, 164, 0.5)');   // Verde - Ideal
    gradient.addColorStop(0.66, 'rgba(255, 193, 7, 0.5)');    // Amarelo - Morno
    gradient.addColorStop(1, 'rgba(227, 108, 57, 0.6)');      // Vermelho - Quente
    return gradient;
  };

  const chartLineData: ChartData<'line'> = {
    labels: last7DaysAverage.map(item => {
      const date = new Date(item.date + 'T00:00:00');
      return `${String(date.getDate()).padStart(2, '0')}/${String(date.getMonth() + 1).padStart(2, '0')}`;
    }),
    datasets: [
      {
        label: 'Temperatura Média (°C)',
        data: last7DaysAverage.map(item => item.average),
        borderColor: createTemperatureGradient,
        backgroundColor: createTemperatureGradient,
        borderWidth: 3,
        tension: 0.4,
        fill: true,
        pointBorderColor: last7DaysAverage.map(item => getColorByTemperature(item.average)),
        pointBackgroundColor: last7DaysAverage.map(item => getColorByTemperature(item.average)),
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
      },
    ],
  };

  useEffect(() => {
    if (last7DaysAverage.length === 0) {
      setAverageTemp(0);
      return;
    }
    const total = last7DaysAverage.reduce((sum, item) => sum + item.average, 0);
    const avg = total / last7DaysAverage.length;
    setAverageTemp(parseFloat(avg.toFixed(1)));
  }, [last7DaysAverage]);


  return (
    <div className="min-h-screen w-full flex justify-center bg-system-background">
      <div className="max-w-[1920px] w-full h-full pb-2 px-4 md:px-8 flex flex-col gap-8">
        <Header />
        <main className='flex flex-col gap-6 w-full'>
          <div className="grid grid-cols-1 lg:grid-cols-6 gap-6 items-stretch">
            <div className="lg:col-span-1 flex flex-col gap-3 lg:h-[500px]">
              {isLoading ? (
                <>
                  <div className="h-[110px] lg:flex-1 lg:min-h-[120px]">
                    <CardSkeleton />
                  </div>
                  <div className="h-[110px] lg:flex-1 lg:min-h-[120px]">
                    <CardSkeleton />
                  </div>
                  <div className="h-[110px] lg:flex-1 lg:min-h-[120px]">
                    <CardSkeleton />
                  </div>
                </>
              ) : (
                <>
                  <div className="h-[110px] lg:flex-1 lg:min-h-[120px]">
                    <CardMetrics title="Total de Sensores" value={metrics.online} unit="" backgroundColor={colors.info} icon={Cpu} />
                  </div>
                  <div className="h-[110px] lg:flex-1 lg:min-h-[120px]">
                    <CardMetrics title="Média de Temp" value={averageTemp} unit="°C" backgroundColor={colors.chartLine} icon={Thermometer} />
                  </div>
                  <div className="h-[110px] lg:flex-1 lg:min-h-[120px]">
                    <CardMetrics title="Alertas" value={metrics.alert} unit="" backgroundColor={colors.error} icon={AlertTriangle} />
                  </div>
                </>
              )}
            </div>
            <div className='lg:col-span-3 bg-system-surface p-3 sm:p-6 rounded-lg shadow-sm border border-system-neutral/20 h-[450px] sm:h-[480px] lg:h-[500px] flex items-center justify-center'>
              {isLoading ? <ChartSkeleton /> : <LineChart data={chartLineData} />}
            </div>
            <div className='lg:col-span-2 bg-system-surface p-4 sm:p-6 rounded-lg shadow-sm border border-system-neutral/20 h-[400px] lg:h-[500px] flex items-center justify-center'>
              {isLoading ? <ChartSkeleton /> : <ChartDonut data={dataDonut} />}
            </div>
          </div>
          <div className="w-full bg-system-surface rounded-lg shadow-sm border border-system-neutral/20 overflow-hidden">
            <div className="max-h-[400px] overflow-y-auto p-4">
              {isLoading ? <TableSkeleton /> : <TableSensors />}
            </div>
          </div>
        </main>        
      </div>
    </div>
  );
}

export default App;
