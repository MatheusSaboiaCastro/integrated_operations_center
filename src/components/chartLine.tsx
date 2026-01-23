import { Line } from 'react-chartjs-2';
import { useColors } from '@/hooks/useColors';
import { ChartData } from 'chart.js/dist/types/index';

export const LineChart = ({data}:{data: ChartData<'line'>}) => {
  const colors = useColors();
  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Monitoramento de Temperatura últimos 7 dias',
        color: colors.textPrimary,
        font: {
          size: 16,
          weight: 'bold' as const
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: colors.neutral,
        },
        ticks: {
          color: colors.textSecondary
        }
      },
      x: {
        grid: {
          display: false
        },
        ticks: {
          color: colors.textSecondary
        }
      }
    },
  };

  return <Line options={options} data={data} />;
};;