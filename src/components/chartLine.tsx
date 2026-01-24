import { Line } from 'react-chartjs-2';
import { useColors } from '@/hooks/useColors';
import { ChartData } from 'chart.js/dist/types/index';

export const LineChart = ({data}:{data: ChartData<'line'>}) => {
  const colors = useColors();
  
  const getFontSize = () => {
    const width = window.innerWidth;
    if (width < 640) return { title: 11, legend: 10, ticks: 9, tooltip: 10 }; 
    if (width < 1024) return { title: 14, legend: 12, ticks: 11, tooltip: 12 }; 
    return { title: 18, legend: 14, ticks: 14, tooltip: 14 }; 
  };

  const getTitle = () => {
    const width = window.innerWidth;
    if (width < 640) return ['Temperatura (últimos 7 dias)', 'Zona Ideal: 20-24°C'];
    return 'Monitoramento de Temperatura últimos 7 dias | Zona Ideal: 20-24°C';
  };

  const fontSize = getFontSize();
  
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          color: colors.textPrimary,
          font: {
            size: fontSize.legend
          },
          padding: window.innerWidth < 640 ? 8 : 12,
          boxWidth: window.innerWidth < 640 ? 30 : 40,
        }
      },
      title: {
        display: true,
        text: getTitle(),
        color: colors.textPrimary,
        font: {
          size: fontSize.title,
          weight: 'bold' as const
        },
        padding: {
          top: window.innerWidth < 640 ? 6 : 10,
          bottom: window.innerWidth < 640 ? 10 : 20
        }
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
    scales: {
      y: {
        beginAtZero: false,
        min: 10,
        max: 35,
        grid: {
          color: colors.neutral,
        },
        ticks: {
          color: colors.textSecondary,
          font: {
            size: fontSize.ticks
          },
          stepSize: 2
        }
      },
      x: {
        grid: {
          display: false
        },
        ticks: {
          color: colors.textSecondary,
          font: {
            size: fontSize.ticks
          }
        }
      }
    },
  };

  return <Line options={options} data={data} />;
};;