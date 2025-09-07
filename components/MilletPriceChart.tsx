

import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/Card';

const initialPriceData = [
  { month: 'Jan', 'Foxtail': 118, 'Pearl': 78, 'Sorghum': 72, 'Ragi': 105 },
  { month: 'Feb', 'Foxtail': 121, 'Pearl': 82, 'Sorghum': 75, 'Ragi': 110 },
  { month: 'Mar', 'Foxtail': 125, 'Pearl': 80, 'Sorghum': 78, 'Ragi': 112 },
  { month: 'Apr', 'Foxtail': 122, 'Pearl': 85, 'Sorghum': 80, 'Ragi': 115 },
  { month: 'May', 'Foxtail': 128, 'Pearl': 88, 'Sorghum': 82, 'Ragi': 118 },
  { month: 'Jun', 'Foxtail': 130, 'Pearl': 90, 'Sorghum': 85, 'Ragi': 120 },
];

const MilletPriceChart = () => {
  const [priceData, setPriceData] = useState(initialPriceData);

  useEffect(() => {
    const interval = setInterval(() => {
      setPriceData(prevData => {
        const lastDataPoint = { ...prevData[prevData.length - 1] };
        // Simulate a small price change
        lastDataPoint['Foxtail'] += (Math.random() - 0.5) * 2;
        lastDataPoint['Pearl'] += (Math.random() - 0.5) * 2;
        lastDataPoint['Sorghum'] += (Math.random() - 0.5) * 2;
        lastDataPoint['Ragi'] += (Math.random() - 0.5) * 2;
        
        // Ensure prices don't go below a certain threshold
        Object.keys(lastDataPoint).forEach(key => {
            if (key !== 'month') {
                (lastDataPoint as any)[key] = Math.max(50, (lastDataPoint as any)[key]);
            }
        });

        const newData = [...prevData];
        newData[newData.length - 1] = lastDataPoint;
        return newData;
      });
    }, 3000); // Update every 3 seconds

    return () => clearInterval(interval); // Cleanup on unmount
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Live Millet Price Trends</CardTitle>
        <CardDescription>
          Real-time average market prices (per kg) for major millet varieties over the last 6 months.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart
            data={priceData}
            margin={{
              top: 5,
              right: 20,
              left: 0,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis unit="₹" domain={['dataMin - 5', 'dataMax + 5']} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--background))',
                border: '1px solid hsl(var(--border))',
                borderRadius: 'var(--radius)',
              }}
            />
            <Legend />
            <Line type="monotone" dataKey="Foxtail" stroke="#8884d8" activeDot={{ r: 8 }} isAnimationActive={false} />
            <Line type="monotone" dataKey="Pearl" stroke="#82ca9d" isAnimationActive={false} />
            <Line type="monotone" dataKey="Sorghum" stroke="#ffc658" isAnimationActive={false} />
            <Line type="monotone" dataKey="Ragi" stroke="#ff7300" isAnimationActive={false} />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default MilletPriceChart;