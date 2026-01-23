import React, { useEffect, useState } from 'react';
import Header from '@/components/header';
import { LineChart } from '@/components/chartLine';
import { ChartDonut } from '@/components/chartDonut';
import { TableSensors } from '@/components/tableSensors';
import { useSensorsMetrics } from '@/hooks/useSensors';
import { useColors } from '@/hooks/useColors';
import { ChartData } from 'chart.js/dist/types/index';
import { useHistories } from '@/hooks/useHistories';
import { CardMetrics } from '@/components/cardMetrics';
import { Thermometer, Cpu, AlertTriangle, LucideIcon } from "lucide-react";

function App() {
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

  const chartLineData: ChartData<'line'> = {
    labels: last7DaysAverage.map(item => {
      const date = new Date(item.date);
      return `${String(date.getDate()).padStart(2, '0')}/${String(date.getMonth() + 1).padStart(2, '0')}`;
    }),
    datasets: [
      {
        label: 'Temperatura Média (°C)',
        data: last7DaysAverage.map(item => item.average),
        borderColor: 'rgb(75, 192, 192)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        borderWidth: 3,
        tension: 0.4,
        fill: true,
        pointBorderColor: 'rgb(75, 192, 192)',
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
    <div className="min-h-screen w-full flex justify-center bg-gray-50">
      <div className="max-w-[1920px] max-h-[1080px] w-full h-screen p-4 md:p-8 flex flex-col gap-8">
        <Header />
        <main className='grid grid-cols-1 xl:grid-cols-2 gap-6 flex-1 items-start mt-20'>
          <div className="flex flex-col gap-6 w-full">
            <div className='flex flex-col sm:flex-row gap-4 sm:gap-6 w-full'>
              <div className="flex-1"><CardMetrics title="Total de Sensores" value={metrics.online} unit="" backgroundColor={colors.info} icon={Thermometer}></CardMetrics></div>
              <div className="flex-1"><CardMetrics title="Média de Temp" value={averageTemp} unit="°C" backgroundColor={'rgb(75, 192, 192)'} icon={Cpu}></CardMetrics></div>
              <div className="flex-1"><CardMetrics title="Alertas" value={metrics.alert} unit="" backgroundColor={colors.error} icon={AlertTriangle}></CardMetrics></div>
            </div>
            <div className='bg-white p-6 rounded-lg shadow-sm border border-gray-100 h-[500px] flex items-center justify-center'>
              <LineChart data={chartLineData} />
            </div>
            <div className='bg-white p-6 rounded-lg shadow-sm border border-gray-100 h-[500px] flex items-center justify-center'>
              <ChartDonut data={dataDonut} /> 
            </div>
          </div>
          <div className="w-full lg:h-full bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden p-4">
            <TableSensors />
          </div>
        </main>        
      </div>
    </div>
  );
}

export default App;
