import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Performance = () => {
  const lineData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        label: 'Hours Worked',
        data: [35, 40, 38, 32],
        borderColor: '#2563eb',
        backgroundColor: 'rgba(37, 99, 235, 0.5)',
        tension: 0.3,
      },
    ],
  };

  const barData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    datasets: [
      {
        label: 'Daily Hours',
        data: [8, 8, 7.5, 9, 8],
        backgroundColor: '#10b981',
      },
    ],
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Performance & Analytics</h2>
      
      <div className="grid-cards">
        <div className="card">
          <h3 className="font-semibold text-lg mb-4">Monthly Trend</h3>
          <div style={{ height: '300px' }}>
            <Line data={lineData} options={{ maintainAspectRatio: false }} />
          </div>
        </div>
        
        <div className="card">
          <h3 className="font-semibold text-lg mb-4">This Week</h3>
          <div style={{ height: '300px' }}>
            <Bar data={barData} options={{ maintainAspectRatio: false }} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Performance;
