import React from 'react';
import Header from '@/components/header';
import { LineChart } from '@/components/chartLine';
import { ChartDonut } from '@/components/chartDonut';
import { TableSensors } from '@/components/tableSensors';
import { useSensorsMetrics } from '@/hooks/useSensors';
import { useColors } from '@/hooks/useColors';
import { ChartData } from 'chart.js/dist/types/index';
import { useHistories } from './hooks/useHistories';

function App() {
  const { metrics } = useSensorsMetrics();
  const { last7DaysAverage } = useHistories();
  const colors = useColors();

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
        pointBackgroundColor: last7DaysAverage.map(item => {
          if (item.average >= 25) return colors.error;
          if (item.average >= 18) return colors.alert;
          return colors.info;                          
        }),
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
      },
    ],
  };


  return (
    <div className="min-h-screen w-full flex justify-center bg-gray-50">
      <div className="max-w-[1920px] max-h-[1080px] w-full h-screen p-4 md:p-8 flex flex-col gap-8">
        <Header />
        <main className='grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 items-start mt-20'>
          <div className="flex flex-col gap-6 w-full">
            <div className='bg-white p-6 rounded-lg shadow-sm border border-gray-100 h-[300px] flex items-center justify-center'>
              <LineChart data={chartLineData} />
            </div>
            <div className='bg-white p-6 rounded-lg shadow-sm border border-gray-100 h-[300px] flex items-center justify-center'>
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
