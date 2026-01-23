import React, { useEffect } from 'react';
import Header from '@/components/header';
import { ChartLine } from 'lucide-react';
import { ChartDonut } from '@/components/chartDonut';
import { TableSensors } from './components/tableSensors';

function App() {

  const dataDonut = {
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

  return (
    <div className="min-h-screen w-full flex justify-center bg-gray-50">
      <div className="max-w-[1920px] max-h-[1080px] w-full h-screen p-4 md:p-8 flex flex-col gap-8">
        <Header />
        <main className='grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 items-start mt-20'>
          <div className="flex flex-col gap-6 w-full">
            <div className='bg-white p-6 rounded-lg shadow-sm border border-gray-100 h-[300px] flex items-center justify-center'>
              <ChartLine size={48} className='text-gray-400' />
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
