import { Line } from 'react-chartjs-2';
import { useColors } from '@/hooks/useColors';
import { ChartData } from 'chart.js/dist/types/index';

export const LineChart = ({data}:{data: ChartData<'line'>}) => {
  const colors = useColors();

  const temperatureRanges = [
    { range: '< 20°C', label: 'Frio', color: 'rgba(79, 158, 234, 1)' },
    { range: '20-24°C', label: 'Ideal', color: 'rgba(45, 183, 164, 1)' },
    { range: '24-28°C', label: 'Morno', color: 'rgba(255, 193, 7, 1)' },
    { range: '≥ 28°C', label: 'Quente', color: 'rgba(227, 108, 57, 1)' }
  ];
  
  const getFontSize = () => {
    const width = window.innerWidth;
    if (width < 640) return { title: 11, legend: 10, ticks: 9, tooltip: 10 }; 
    if (width < 1024) return { title: 14, legend: 12, ticks: 11, tooltip: 12 }; 
    return { title: 18, legend: 14, ticks: 14, tooltip: 14 }; 
  };

  const getTitle = () => {
    const width = window.innerWidth;
    if (width < 640) return ['Temperatura Média', 'Zona Ideal: 20-24°C'];
    return 'Temperatura Média últimos 7 dias | Zona Ideal: 20-24°C';
  };

  const fontSize = getFontSize();
  
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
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

  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-4 px-2">
        <div className="flex items-center gap-2">
          <div 
            className="h-3 w-20 sm:w-32 rounded"
            style={{
              background: 'linear-gradient(to right, rgba(79, 158, 234, 1), rgba(45, 183, 164, 1), rgba(255, 193, 7, 1), rgba(227, 108, 57, 1))'
            }}
          />
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs sm:text-sm">
          {temperatureRanges.map((item, index) => (
            <div key={index} className="flex items-center gap-1.5">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: item.color }}
              />
              <span style={{ color: colors.textSecondary }}>
                {item.range} - {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
      
      <div className="flex-1 min-h-0">
        <Line options={options} data={data} />
      </div>
    </div>
  );
};;