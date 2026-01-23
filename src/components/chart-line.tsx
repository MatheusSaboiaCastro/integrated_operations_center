import { Line } from 'react-chartjs-2';

export const LineChart = () => {
  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Crescimento Mensal',
      },
    },
    scales: {
      y: {
        beginAtZero: true, // Começa do 0 no eixo Y
        grid: {
             color: '#E2E8F0', // Cor das linhas de grade (opcional)
        }
      },
      x: {
        grid: {
             display: false // Remove grade vertical para limpar o visual
        }
      }
    },
  };

  const data = {
    labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul'],
    datasets: [
      {
        label: 'Vendas',
        data: [12, 19, 15, 25, 22, 30, 45],
        borderColor: '#10B981', // Verde Emerald (Sistema Sucesso)
        backgroundColor: 'rgba(16, 185, 129, 0.2)', // Verde com transparência para o fundo
        tension: 0.4, // Curvatura da linha (0 = reta, 1 = muito curva)
        fill: true, // Preenche a área abaixo da linha
        pointRadius: 4, // Tamanho da bolinha
        pointBackgroundColor: '#10B981',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
      },
    ],
  };

  return <Line options={options} data={data} />;
};