import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

import Button from '../../../components/ui/Button';

const ParameterChart = ({ 
  title, 
  data, 
  parameters, 
  timeRange, 
  onTimeRangeChange,
  isLoading 
}) => {
  const [selectedParams, setSelectedParams] = useState(parameters?.map(p => p?.key));
  const [zoomDomain, setZoomDomain] = useState(null);

  const timeRangeOptions = [
    { label: '1H', value: '1h' },
    { label: '6H', value: '6h' },
    { label: '12H', value: '12h' },
    { label: '24H', value: '24h' },
    { label: '7D', value: '7d' }
  ];

  const toggleParameter = (paramKey) => {
    setSelectedParams(prev => 
      prev?.includes(paramKey) 
        ? prev?.filter(k => k !== paramKey)
        : [...prev, paramKey]
    );
  };

  const resetZoom = () => {
    setZoomDomain(null);
  };

  const formatTooltipValue = (value, name) => {
    const param = parameters?.find(p => p?.key === name);
    return [`${value}${param?.unit || ''}`, param?.label || name];
  };

  const formatXAxisLabel = (tickItem) => {
    const date = new Date(tickItem);
    return date?.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  if (isLoading) {
    return (
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-center h-80">
          <div className="flex items-center space-x-2 text-muted-foreground">
            <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            <span>Loading chart data...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <h3 className="text-lg font-semibold text-foreground">{title}</h3>
          {zoomDomain && (
            <Button
              variant="outline"
              size="sm"
              onClick={resetZoom}
              iconName="ZoomOut"
              iconPosition="left"
            >
              Reset Zoom
            </Button>
          )}
        </div>

        {/* Time Range Selector */}
        <div className="flex items-center space-x-2">
          {timeRangeOptions?.map((option) => (
            <Button
              key={option?.value}
              variant={timeRange === option?.value ? 'default' : 'outline'}
              size="sm"
              onClick={() => onTimeRangeChange(option?.value)}
            >
              {option?.label}
            </Button>
          ))}
        </div>
      </div>
      {/* Parameter Toggles */}
      <div className="flex flex-wrap gap-2 mb-4">
        {parameters?.map((param) => (
          <Button
            key={param?.key}
            variant={selectedParams?.includes(param?.key) ? 'default' : 'outline'}
            size="sm"
            onClick={() => toggleParameter(param?.key)}
            className="text-xs"
          >
            <div 
              className="w-2 h-2 rounded-full mr-2" 
              style={{ backgroundColor: param?.color }}
            />
            {param?.label}
          </Button>
        ))}
      </div>
      {/* Chart */}
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            onMouseDown={(e) => {
              if (e && e?.activeLabel) {
                setZoomDomain({ start: e?.activeLabel });
              }
            }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis 
              dataKey="timestamp"
              tickFormatter={formatXAxisLabel}
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              domain={zoomDomain ? [zoomDomain?.start, zoomDomain?.end] : ['dataMin', 'dataMax']}
            />
            <YAxis 
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '6px',
                color: 'hsl(var(--foreground))'
              }}
              formatter={formatTooltipValue}
              labelFormatter={(label) => `Time: ${new Date(label)?.toLocaleTimeString()}`}
            />
            <Legend />
            
            {parameters?.filter(param => selectedParams?.includes(param?.key))?.map((param) => (
                <Line
                  key={param?.key}
                  type="monotone"
                  dataKey={param?.key}
                  stroke={param?.color}
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4, stroke: param?.color, strokeWidth: 2 }}
                  name={param?.label}
                />
              ))
            }
          </LineChart>
        </ResponsiveContainer>
      </div>
      {/* Chart Info */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Last updated: {new Date()?.toLocaleTimeString()}</span>
          <span>Data points: {data?.length}</span>
        </div>
      </div>
    </div>
  );
};

export default ParameterChart;