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
  BarElement,
  ArcElement
} from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { systemMetrics } from '../../data/mockData';

ChartJS.register(
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  BarElement,
  Title, 
  Tooltip, 
  Legend,
  ArcElement
);

interface MetricCardProps {
  title: string;
  value: number | string;
  change: number;
  icon: string;
  color: string;
  delay: number;
}

const MetricCard: React.FC<MetricCardProps> = ({ title, value, change, icon, color, delay }) => {
  const isPositiveChange = change >= 0;
  
  return (
    <motion.div 
      className="bg-white rounded-xl shadow-sm p-5 flex items-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      <div className={`w-12 h-12 rounded-lg flex items-center justify-center mr-4 ${color}`}>
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={icon} />
        </svg>
      </div>
      <div>
        <h4 className="text-sm font-medium text-gray-500">{title}</h4>
        <div className="flex items-center">
          <span className="text-xl font-bold text-gray-800">{value}</span>
          <span className={`ml-2 text-sm font-medium ${isPositiveChange ? 'text-green-500' : 'text-red-500'}`}>
            {isPositiveChange ? '+' : ''}{change}%
          </span>
        </div>
      </div>
    </motion.div>
  );
};

const SystemHealthChart: React.FC = () => {
  const data = {
    labels: ['Excellent', 'Bon', 'Attention', 'Critique'],
    datasets: [
      {
        data: [68, 22, 8, 2],
        backgroundColor: [
          'rgba(72, 187, 120, 0.7)',
          'rgba(66, 153, 225, 0.7)',
          'rgba(237, 137, 54, 0.7)',
          'rgba(229, 62, 62, 0.7)',
        ],
        borderColor: [
          'rgb(72, 187, 120)',
          'rgb(66, 153, 225)',
          'rgb(237, 137, 54)',
          'rgb(229, 62, 62)',
        ],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '70%',
    plugins: {
      legend: {
        position: 'right' as const,
        align: 'center' as const,
        labels: {
          boxWidth: 12,
          padding: 20,
          font: {
            size: 11
          }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        bodyFont: {
          family: "'Inter', sans-serif",
          size: 12
        },
        titleFont: {
          family: "'Inter', sans-serif",
          weight: 'bold',
          size: 13
        },
        callbacks: {
          label: function(context: any) {
            return `${context.label}: ${context.raw}%`;
          }
        }
      }
    }
  };

  return (
    <div className="h-full flex items-center justify-center relative">
      <div className="h-[200px] w-full">
        <Doughnut data={data} options={options} />
      </div>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold text-gray-700">90%</span>
        <span className="text-sm font-medium text-gray-500">Santé</span>
      </div>
    </div>
  );
};

const SystemOverview: React.FC = () => {
  const latestMetrics = systemMetrics[systemMetrics.length - 1];
  
  const metrics = [
    { 
      title: "CPU", 
      value: `${latestMetrics.cpu}%`, 
      change: 7, 
      icon: "M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z",
      color: "bg-blue-500",
      delay: 0.1
    },
    { 
      title: "Mémoire", 
      value: `${latestMetrics.memory}%`, 
      change: 5, 
      icon: "M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4", 
      color: "bg-purple-500",
      delay: 0.2
    },
    { 
      title: "Taux d'erreur", 
      value: `${latestMetrics.errorRate}%`, 
      change: -0.3, 
      icon: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z", 
      color: "bg-red-500",
      delay: 0.3
    },
    { 
      title: "Intégrations", 
      value: "25", 
      change: 12, 
      icon: "M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4", 
      color: "bg-green-500",
      delay: 0.4
    }
  ];

  return (
    <motion.div 
      className="bg-white rounded-xl shadow-lg p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h3 className="text-lg font-bold text-gray-800 mb-6">État du Système</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {metrics.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>

      <div className="border-t pt-6">
        <h4 className="text-md font-semibold text-gray-700 mb-4">Santé Globale du Système</h4>
        <SystemHealthChart />
      </div>
    </motion.div>
  );
};

export default SystemOverview;
