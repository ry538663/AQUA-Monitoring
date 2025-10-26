import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';

const MortalityTrends = () => {
  const mortalityData = [
    { date: '10/19', mortality: 0.8, target: 1.0 },
    { date: '10/20', mortality: 1.2, target: 1.0 },
    { date: '10/21', mortality: 0.9, target: 1.0 },
    { date: '10/22', mortality: 1.5, target: 1.0 },
    { date: '10/23', mortality: 1.1, target: 1.0 },
    { date: '10/24', mortality: 0.7, target: 1.0 },
    { date: '10/25', mortality: 0.6, target: 1.0 },
    { date: '10/26', mortality: 0.5, target: 1.0 }
  ];

  const currentMortality = mortalityData?.[mortalityData?.length - 1]?.mortality;
  const previousMortality = mortalityData?.[mortalityData?.length - 2]?.mortality;
  const changePercent = ((currentMortality - previousMortality) / previousMortality * 100)?.toFixed(1);
  const isImproving = changePercent < 0;

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
          <p className="font-medium text-foreground mb-2">{label}</p>
          {payload?.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry?.color }}>
              {entry?.name}: {entry?.value}%
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-error/10 rounded-lg flex items-center justify-center">
            <Icon name="TrendingDown" size={18} className="text-error" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Mortality Rate Trends</h3>
            <p className="text-sm text-muted-foreground">Daily mortality percentage</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-foreground">{currentMortality}%</div>
          <div className={`flex items-center space-x-1 text-sm ${isImproving ? 'text-success' : 'text-error'}`}>
            <Icon name={isImproving ? 'TrendingDown' : 'TrendingUp'} size={14} />
            <span>{Math.abs(changePercent)}%</span>
          </div>
        </div>
      </div>

      <div className="h-48 mb-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={mortalityData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis 
              dataKey="date" 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#64748B' }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#64748B' }}
              domain={[0, 2]}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="mortality"
              stroke="#DC2626"
              strokeWidth={2}
              dot={{ fill: '#DC2626', strokeWidth: 2, r: 4 }}
              name="Mortality Rate"
            />
            <Line
              type="monotone"
              dataKey="target"
              stroke="#64748B"
              strokeWidth={1}
              strokeDasharray="5 5"
              dot={false}
              name="Target"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-3 gap-4 text-center">
        <div>
          <div className="text-lg font-semibold text-foreground">0.8%</div>
          <div className="text-xs text-muted-foreground">7-day avg</div>
        </div>
        <div>
          <div className="text-lg font-semibold text-foreground">1.0%</div>
          <div className="text-xs text-muted-foreground">Target</div>
        </div>
        <div>
          <div className="text-lg font-semibold text-success">-37%</div>
          <div className="text-xs text-muted-foreground">vs last week</div>
        </div>
      </div>
    </div>
  );
};

export default MortalityTrends;