import React from 'react';
import Header from '@/components/header';
import { ChartLine } from 'lucide-react';
import { ChartDonut } from '@/components/chart-donut';
import { TableSensors } from './components/table-sensors';

function App() {
  const tableData = [
    { id: 1, name: 'Tarefa 1', status: 'Concluída' },
    { id: 2, name: 'Tarefa 2', status: 'Pendente' },
    { id: 3, name: 'Tarefa 3', status: 'Atrasada' },
  ];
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
              <ChartDonut /> 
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
