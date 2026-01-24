import { Doughnut } from 'react-chartjs-2';
import { useColors } from '@/hooks/useColors';
import { ChartData } from 'chart.js';


export const ChartDonut = ({ data }: { data: ChartData<'doughnut'> }) => {
  const colors = useColors();
  
  const getFontSize = () => {
    const width = window.innerWidth;
    if (width < 640) return { title: 12, legend: 10, tooltip: 10 }; 
    if (width < 1024) return { title: 16, legend: 12, tooltip: 14 };
    return { title: 20, legend: 16, tooltip: 20 };
  };

  const fontSize = getFontSize();
  
  const options = {
    responsive: true,
    maintainAspectRatio: false, 
    cutout: '50%',    
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          color: colors.textPrimary,
          usePointStyle: true,
          padding: 20,
          font: {
              size: fontSize.legend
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
          size: fontSize.title,
          weight: 'bold' as const
        },
        color: colors.textPrimary
      },
      tooltip: {
        backgroundColor: colors.surface,
        titleColor: colors.textPrimary,
        bodyColor: colors.textPrimary,
        borderColor: colors.neutral,
        borderWidth: 1,
        padding: 12,
        boxPadding: 6,
        usePointStyle: true,
        titleFont: {
          size: fontSize.tooltip
        },
        bodyFont: {
          size: fontSize.tooltip
        }
      }
    },
  };

  return <Doughnut data={data} options={options} />
};