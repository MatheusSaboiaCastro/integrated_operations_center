import { Line } from 'react-chartjs-2';
import { useColors } from '@/hooks/useColors';
import { ChartData } from 'chart.js/dist/types/index';

export const LineChart = ({data}:{data: ChartData<'line'>}) => {
  const colors = useColors();
  
  const getFontSize = () => {
    const width = window.innerWidth;
    if (width < 640) return { title: 12, legend: 10, ticks: 10, tooltip: 10 }; 
    if (width < 1024) return { title: 16, legend: 12, ticks: 12, tooltip: 14 }; 
    return { title: 20, legend: 16, ticks: 16, tooltip: 20 }; 
  };

  const fontSize = getFontSize();
  
  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          color: colors.textPrimary,
          font: {
            size: fontSize.legend
          }
        }
      },
      title: {
        display: true,
        text: 'Monitoramento de Temperatura últimos 7 dias | Zona Ideal: 20-24°C',
        color: colors.textPrimary,
        font: {
          size: fontSize.title,
          weight: 'bold' as const
        },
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
        },
        callbacks: {
          afterBody: (context: any) => {
            const temp = context[0].parsed.y;
            if (temp >= 20 && temp <= 24) {
              return ['', '✓ Zona de Conforto'];
            } else if (temp < 20) {
              return ['', '⚠ Abaixo do ideal'];
            } else {
              return ['', '⚠ Acima do ideal'];
            }
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: false,
        min: 10,
        max: 30,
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