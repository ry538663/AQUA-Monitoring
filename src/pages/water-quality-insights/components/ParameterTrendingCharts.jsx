import React, { useState } from 'react';
import { Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, ComposedChart } from 'recharts';
import Icon from '../../../components/AppIcon';

const ParameterTrendingCharts = () => {
  const [selectedParameter, setSelectedParameter] = useState('temperature');
  const [timeRange, setTimeRange] = useState('24h');

  const parameters = [
    { id: 'temperature', name: 'Temperature', unit: '°C', color: '#0891B2', thresholds: { min: 22, max: 26 } },
    { id: 'ph', name: 'pH Level', unit: '', color: '#059669', thresholds: { min: 6.8, max: 7.5 } },
    { id: 'oxygen', name: 'Dissolved Oxygen', unit: 'mg/L', color: '#D97706', thresholds: { min: 6.0, max: 12.0 } },
    { id: 'ammonia', name: 'Ammonia', unit: 'mg/L', color: '#DC2626', thresholds: { min: 0, max: 0.1 } },
    { id: 'turbidity', name: 'Turbidity', unit: 'NTU', color: '#7C3AED', thresholds: { min: 0, max: 15 } },
    { id: 'nitrate', name: 'Nitrate', unit: 'mg/L', color: '#F59E0B', thresholds: { min: 0, max: 10 } }
  ];

  const timeRanges = [
    { id: '24h', name: '24 Hours' },
    { id: '7d', name: '7 Days' },
    { id: '30d', name: '30 Days' },
    { id: '90d', name: '90 Days' }
  ];

  // Mock data generation for different parameters and time ranges
  const generateMockData = (paramId, range) => {
    const param = parameters?.find(p => p?.id === paramId);
    const dataPoints = range === '24h' ? 24 : range === '7d' ? 168 : range === '30d' ? 720 : 2160;
    const interval = range === '24h' ? 1 : range === '7d' ? 1 : range === '30d' ? 1 : 1;
    
    const data = [];
    const now = new Date();
    
    for (let i = dataPoints - 1; i >= 0; i--) {
      const timestamp = new Date(now.getTime() - (i * interval * 60 * 60 * 1000));
      let value;
      
      // Generate realistic values based on parameter type
      switch (paramId) {
        case 'temperature':
          value = 24 + Math.sin(i * 0.1) * 2 + (Math.random() - 0.5) * 1;
          break;
        case 'ph':
          value = 7.2 + Math.sin(i * 0.05) * 0.3 + (Math.random() - 0.5) * 0.2;
          break;
        case 'oxygen':
          value = 7.5 + Math.sin(i * 0.08) * 1.5 + (Math.random() - 0.5) * 0.8;
          break;
        case 'ammonia':
          value = 0.05 + Math.sin(i * 0.03) * 0.03 + (Math.random() - 0.5) * 0.02;
          break;
        case 'turbidity':
          value = 10 + Math.sin(i * 0.06) * 3 + (Math.random() - 0.5) * 2;
          break;
        case 'nitrate':
          value = 6 + Math.sin(i * 0.04) * 2 + (Math.random() - 0.5) * 1.5;
          break;
        default:
          value = Math.random() * 10;
      }
      
      // Ensure value is within reasonable bounds
      value = Math.max(0, value);
      
      data?.push({
        timestamp: timestamp?.toISOString(),
        time: range === '24h' ? timestamp?.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
          : timestamp?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        value: parseFloat(value?.toFixed(2)),
        inRange: value >= param?.thresholds?.min && value <= param?.thresholds?.max
      });
    }
    
    return data;
  };

  const currentParam = parameters?.find(p => p?.id === selectedParameter);
  const chartData = generateMockData(selectedParameter, timeRange);
  
  // Calculate violations
  const violations = chartData?.filter(d => !d?.inRange);
  const violationPercentage = ((violations?.length / chartData?.length) * 100)?.toFixed(1);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
          <p className="text-sm font-medium text-foreground">{label}</p>
          <p className="text-sm text-muted-foreground">
            <span className="font-medium" style={{ color: currentParam?.color }}>
              {data?.value} {currentParam?.unit}
            </span>
          </p>
          <p className="text-xs text-muted-foreground">
            Status: <span className={data?.inRange ? 'text-success' : 'text-error'}>
              {data?.inRange ? 'Within Range' : 'Out of Range'}
            </span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6 space-y-4 lg:space-y-0">
        <h3 className="text-lg font-semibold text-foreground">Parameter Trending Analysis</h3>
        
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
          {/* Parameter Selector */}
          <select
            value={selectedParameter}
            onChange={(e) => setSelectedParameter(e?.target?.value)}
            className="px-3 py-2 bg-muted/50 border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {parameters?.map(param => (
              <option key={param?.id} value={param?.id}>
                {param?.name}
              </option>
            ))}
          </select>

          {/* Time Range Selector */}
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e?.target?.value)}
            className="px-3 py-2 bg-muted/50 border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {timeRanges?.map(range => (
              <option key={range?.id} value={range?.id}>
                {range?.name}
              </option>
            ))}
          </select>
        </div>
      </div>
      {/* Statistics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="p-3 bg-muted/30 rounded-md">
          <div className="text-lg font-semibold text-foreground">
            {chartData?.[chartData?.length - 1]?.value} {currentParam?.unit}
          </div>
          <div className="text-xs text-muted-foreground">Current Value</div>
        </div>
        <div className="p-3 bg-muted/30 rounded-md">
          <div className="text-lg font-semibold text-foreground">
            {Math.max(...chartData?.map(d => d?.value))?.toFixed(2)} {currentParam?.unit}
          </div>
          <div className="text-xs text-muted-foreground">Peak Value</div>
        </div>
        <div className="p-3 bg-muted/30 rounded-md">
          <div className="text-lg font-semibold text-foreground">
            {(chartData?.reduce((sum, d) => sum + d?.value, 0) / chartData?.length)?.toFixed(2)} {currentParam?.unit}
          </div>
          <div className="text-xs text-muted-foreground">Average</div>
        </div>
        <div className="p-3 bg-muted/30 rounded-md">
          <div className={`text-lg font-semibold ${violationPercentage > 0 ? 'text-error' : 'text-success'}`}>
            {violationPercentage}%
          </div>
          <div className="text-xs text-muted-foreground">Violations</div>
        </div>
      </div>
      {/* Threshold Information */}
      <div className="mb-4 p-3 bg-muted/20 rounded-md">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Target Range:</span>
          <span className="text-sm font-medium text-foreground">
            {currentParam?.thresholds?.min} - {currentParam?.thresholds?.max} {currentParam?.unit}
          </span>
        </div>
      </div>
      {/* Chart */}
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis 
              dataKey="time" 
              stroke="var(--color-muted-foreground)"
              fontSize={12}
            />
            <YAxis 
              stroke="var(--color-muted-foreground)"
              fontSize={12}
              domain={['dataMin - 1', 'dataMax + 1']}
            />
            <Tooltip content={<CustomTooltip />} />
            
            {/* Threshold bands */}
            <ReferenceLine 
              y={currentParam?.thresholds?.min} 
              stroke="#059669" 
              strokeDasharray="5 5"
              label={{ value: "Min", position: "right" }}
            />
            <ReferenceLine 
              y={currentParam?.thresholds?.max} 
              stroke="#059669" 
              strokeDasharray="5 5"
              label={{ value: "Max", position: "right" }}
            />
            
            {/* Main trend line */}
            <Line
              type="monotone"
              dataKey="value"
              stroke={currentParam?.color}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: currentParam?.color }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
      {/* Violation Timeline */}
      {violations?.length > 0 && (
        <div className="mt-6 pt-4 border-t border-border">
          <div className="flex items-center space-x-2 mb-3">
            <Icon name="AlertTriangle" size={16} className="text-warning" />
            <h4 className="text-sm font-semibold text-foreground">Recent Violations</h4>
          </div>
          <div className="space-y-2 max-h-32 overflow-y-auto">
            {violations?.slice(-5)?.map((violation, index) => (
              <div key={index} className="flex items-center justify-between p-2 bg-error/10 rounded-md border border-error/20">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-error rounded-full"></div>
                  <span className="text-sm text-foreground">
                    {violation?.value} {currentParam?.unit}
                  </span>
                </div>
                <span className="text-xs text-muted-foreground">{violation?.time}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ParameterTrendingCharts;