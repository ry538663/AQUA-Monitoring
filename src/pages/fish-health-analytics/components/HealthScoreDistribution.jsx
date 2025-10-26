import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import Icon from '../../../components/AppIcon';

const HealthScoreDistribution = () => {
  const healthDistributionData = [
    { name: 'Excellent', value: 45, color: '#059669', count: 1250 },
    { name: 'Good', value: 32, color: '#0891B2', count: 890 },
    { name: 'Fair', value: 18, color: '#F59E0B', count: 500 },
    { name: 'Poor', value: 5, color: '#DC2626', count: 139 }
  ];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
          <p className="font-medium text-foreground">{data?.name} Health</p>
          <p className="text-sm text-muted-foreground">
            {data?.count} fish ({data?.value}%)
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-success/10 rounded-lg flex items-center justify-center">
            <Icon name="Heart" size={18} className="text-success" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Health Score Distribution</h3>
            <p className="text-sm text-muted-foreground">Current population health status</p>
          </div>
        </div>
        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
          <Icon name="Clock" size={14} />
          <span>Updated 2 min ago</span>
        </div>
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={healthDistributionData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={2}
              dataKey="value"
            >
              {healthDistributionData?.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry?.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-2 gap-4 mt-6">
        {healthDistributionData?.map((item, index) => (
          <div key={index} className="flex items-center space-x-3">
            <div 
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: item?.color }}
            />
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">{item?.name}</span>
                <span className="text-sm text-muted-foreground">{item?.value}%</span>
              </div>
              <p className="text-xs text-muted-foreground">{item?.count?.toLocaleString()} fish</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HealthScoreDistribution;