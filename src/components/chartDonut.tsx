import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { useColors } from '@/hooks/useColors';


export const ChartDonut = ({ data }: { data: any }) => {
  const colors = useColors();
  const options = {
    responsive: true,
    maintainAspectRatio: false, 
    cutout: '50%',    
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
            usePointStyle: true,
            padding: 20,
            font: {
                size: 12
            }
        }
      },
      title: {
        display: true,
        text: 'Visão Geral de Status',
        padding: {
            bottom: 20
        },
        font: {
            size: 16,
            weight: 'bold' as const
        }
      },
      tooltip: {
        backgroundColor: colors.surface,
        padding: 12,
        boxPadding: 6,
        usePointStyle: true,
      }
    },
  };

  return <Doughnut data={data} options={options} />
};