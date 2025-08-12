import React from 'react';
import { motion } from 'framer-motion';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  Title, 
  Tooltip, 
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { dataFlowMetrics } from '../../data/mockData';

ChartJS.register(
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  Title, 
  Tooltip, 
  Legend,
  Filler
);

const DataFlowChart: React.FC = () => {
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          color: '#718096',
          font: {
            family: "'Inter', sans-serif",
            size: 12
          },
          boxWidth: 12,
          usePointStyle: true,
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        bodyFont: {
          family: "'Inter', sans-serif"
        },
        titleFont: {
          family: "'Inter', sans-serif",
          weight: 'bold'
        }
      }
    },
    scales: {
      x: {
        grid: {
          color: 'rgba(113, 128, 150, 0.1)',
          tickLength: 0,
        },
        ticks: {
          color: '#718096',
          font: {
            family: "'Inter', sans-serif",
            size: 10
          }
        }
      },
      y: {
        grid: {
          color: 'rgba(113, 128, 150, 0.1)',
          tickLength: 0,
        },
        ticks: {
          color: '#718096',
          font: {
            family: "'Inter', sans-serif",
            size: 10
          },
          stepSize: 500
        }
      }
    },
    elements: {
      line: {
        tension: 0.4
      },
      point: {
        radius: 3,
        hoverRadius: 5
      }
    },
    interaction: {
      mode: 'index' as const,
      intersect: false,
    },
  };

  const data = {
    labels: dataFlowMetrics.map(item => item.date),
    datasets: [
      {
        label: 'Données envoyées',
        data: dataFlowMetrics.map(item => item.sent),
        borderColor: '#4299E1',
        backgroundColor: 'rgba(66, 153, 225, 0.1)',
        fill: true,
        borderWidth: 2,
        pointBackgroundColor: '#4299E1',
      },
      {
        label: 'Données reçues',
        data: dataFlowMetrics.map(item => item.received),
        borderColor: '#38B2AC',
        backgroundColor: 'rgba(56, 178, 172, 0.1)',
        fill: true,
        borderWidth: 2,
        pointBackgroundColor: '#38B2AC',
      }
    ],
  };

  return (
    <motion.div 
      className="bg-white rounded-xl shadow-lg p-6 h-[350px]"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-gray-800">Flux de Données (7 derniers jours)</h3>
        <select className="text-sm bg-gray-100 border border-gray-200 rounded-md px-3 py-1 text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option value="7">7 jours</option>
          <option value="30">30 jours</option>
          <option value="90">90 jours</option>
        </select>
      </div>
      <div className="h-[260px]">
        <Line options={options} data={data} />
      </div>
    </motion.div>
  );
};

export default DataFlowChart;
