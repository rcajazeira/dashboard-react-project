import React, { useState, useEffect } from 'react';
import { Box, Typography } from '@mui/material';
import { PieChart, Pie, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { getRealTimeSales, getRealTimeStock } from '../data/realTimeData';

const Dashboard = () => {
  const [salesData, setSalesData] = useState([]);
  const [stockData, setStockData] = useState([]);

  useEffect(() => {
    const unsubscribeSales = getRealTimeSales((data) => {
      setSalesData(data);
    });

    const unsubscribeStock = getRealTimeStock((data) => {
      setStockData(data);
    });

    // Cleanup function para parar a simulação quando o componente for desmontado
    return () => {
      unsubscribeSales();
      unsubscribeStock();
    };
  }, []);

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>
        Dashboard de Vendas e Estoque
      </Typography>

      <Box sx={{ display: 'flex', gap: 4, mt: 4 }}>
        <Box>
          <Typography variant="h6">Vendas por Produto</Typography>
          <PieChart width={400} height={300}>
            <Pie data={salesData} dataKey="sales" nameKey="name" cx="50%" cy="50%" outerRadius={100} fill="#8884d8" label />
            <Tooltip />
            <Legend />
          </PieChart>
        </Box>

        <Box>
          <Typography variant="h6">Estoque Atual</Typography>
          <BarChart width={400} height={300} data={stockData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="stock" fill="#82ca9d" />
          </BarChart>
        </Box>
      </Box>
    </Box>
  );
};

export default Dashboard;