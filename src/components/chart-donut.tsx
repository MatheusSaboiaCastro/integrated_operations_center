import React from 'react';
import { Doughnut } from 'react-chartjs-2';

export const ChartDonut = () => {
  
  // 1. Dados
  const data = {
    labels: ['Concluídas', 'Pendentes', 'Atrasadas'],
    datasets: [
      {
        label: '# de Tarefas',
        data: [65, 25, 10], // Os valores
        backgroundColor: [
          '#10B981', // Verde (Sucesso)
          '#64748B', // Cinza (Neutro)
          '#EF4444', // Vermelho (Erro)
        ],
        // Adiciona uma borda branca entre os segmentos para destacar
        borderColor: ['#ffffff', '#ffffff', '#ffffff'],
        borderWidth: 2,
        hoverOffset: 4, // Efeito de "pular" para fora quando passa o mouse
      },
    ],
  };

  // 2. Opções
  const options = {
    responsive: true,
    maintainAspectRatio: false, // Importante para controlar a altura via CSS/Tailwind
    // *** O SEGREDO DA ROSCA ***
    cutout: '75%', // Define a espessura da rosca (50% é mais grosso, 90% é bem fino)
    
    plugins: {
      legend: {
        position: 'bottom' as const, // Legenda abaixo do gráfico
        labels: {
            usePointStyle: true, // Usa bolinhas em vez de quadrados na legenda
            padding: 20, // Espaço entre a legenda e o gráfico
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
          // Configuração extra para tooltips mais bonitos (opcional)
          backgroundColor: '#1E293B', // Slate-800
          padding: 12,
          boxPadding: 6,
          usePointStyle: true,
      }
    },
  };

  return <Doughnut data={data} options={options} />
};