import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

import Button from '../../../components/ui/Button';

const ProductionChart = ({ data, selectedPonds, onPondToggle }) => {
  const [chartType, setChartType] = useState('area');
  const [timeRange, setTimeRange] = useState('3months');

  const chartData = [
    { month: 'Jan', pond1: 2400, pond2: 1800, pond3: 2200, pond4: 1600, pond5: 2000, profitMargin: 15.2 },
    { month: 'Feb', pond1: 2600, pond2: 2000, pond3: 2400, pond4: 1800, pond5: 2200, profitMargin: 16.8 },
    { month: 'Mar', pond1: 2800, pond2: 2200, pond3: 2600, pond4: 2000, pond5: 2400, profitMargin: 18.1 },
    { month: 'Apr', pond1: 3000, pond2: 2400, pond3: 2800, pond4: 2200, pond5: 2600, profitMargin: 19.5 },
    { month: 'May', pond1: 3200, pond2: 2600, pond3: 3000, pond4: 2400, pond5: 2800, profitMargin: 20.2 },
    { month: 'Jun', pond1: 3400, pond2: 2800, pond3: 3200, pond4: 2600, pond5: 3000, profitMargin: 21.8 },
    { month: 'Jul', pond1: 3600, pond2: 3000, pond3: 3400, pond4: 2800, pond5: 3200, profitMargin: 22.4 },
    { month: 'Aug', pond1: 3800, pond2: 3200, pond3: 3600, pond4: 3000, pond5: 3400, profitMargin: 23.1 },
    { month: 'Sep', pond1: 4000, pond2: 3400, pond3: 3800, pond4: 3200, pond5: 3600, profitMargin: 24.5 },
    { month: 'Oct', pond1: 4200, pond2: 3600, pond3: 4000, pond4: 3400, pond5: 3800, profitMargin: 25.2 }
  ];

  const pondColors = {
    pond1: '#0891B2',
    pond2: '#0F766E',
    pond3: '#F59E0B',
    pond4: '#059669',
    pond5: '#DC2626'
  };

  const pondLabels = {
    pond1: 'Pond 1 - Main Production',
    pond2: 'Pond 2 - Nursery',
    pond3: 'Pond 3 - Breeding',
    pond4: 'Pond 4 - Quarantine',
    pond5: 'Pond 5 - Research'
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-4 shadow-lg">
          <p className="font-medium text-foreground mb-2">{`Month: ${label}`}</p>
          {payload?.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry?.color }}>
              {`${pondLabels?.[entry?.dataKey] || entry?.dataKey}: ${entry?.value} kg`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Production Volume Trends</h3>
          <p className="text-sm text-muted-foreground">Monthly production by pond with profitability overlay</p>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant={chartType === 'area' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setChartType('area')}
            iconName="AreaChart"
          >
            Area
          </Button>
          <Button
            variant={chartType === 'line' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setChartType('line')}
            iconName="LineChart"
          >
            Line
          </Button>
        </div>
      </div>
      {/* Pond Filter Buttons */}
      <div className="flex flex-wrap gap-2 mb-6">
        {Object.entries(pondLabels)?.map(([pondKey, label]) => (
          <Button
            key={pondKey}
            variant={selectedPonds?.includes(pondKey) ? 'default' : 'outline'}
            size="sm"
            onClick={() => onPondToggle(pondKey)}
            className="text-xs"
          >
            <div 
              className="w-3 h-3 rounded-full mr-2" 
              style={{ backgroundColor: pondColors?.[pondKey] }}
            />
            {label?.split(' - ')?.[0]}
          </Button>
        ))}
      </div>
      {/* Chart Container */}
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'area' ? (
            <AreaChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="month" 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <YAxis 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              
              {selectedPonds?.map((pondKey) => (
                <Area
                  key={pondKey}
                  type="monotone"
                  dataKey={pondKey}
                  stackId="1"
                  stroke={pondColors?.[pondKey]}
                  fill={pondColors?.[pondKey]}
                  fillOpacity={0.6}
                  name={pondLabels?.[pondKey]}
                />
              ))}
              
              <Line
                type="monotone"
                dataKey="profitMargin"
                stroke="#DC2626"
                strokeWidth={2}
                dot={{ fill: '#DC2626', strokeWidth: 2, r: 4 }}
                name="Profit Margin %"
              />
            </AreaChart>
          ) : (
            <LineChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="month" 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <YAxis 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              
              {selectedPonds?.map((pondKey) => (
                <Line
                  key={pondKey}
                  type="monotone"
                  dataKey={pondKey}
                  stroke={pondColors?.[pondKey]}
                  strokeWidth={2}
                  dot={{ fill: pondColors?.[pondKey], strokeWidth: 2, r: 4 }}
                  name={pondLabels?.[pondKey]}
                />
              ))}
              
              <Line
                type="monotone"
                dataKey="profitMargin"
                stroke="#DC2626"
                strokeWidth={2}
                dot={{ fill: '#DC2626', strokeWidth: 2, r: 4 }}
                name="Profit Margin %"
              />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ProductionChart;