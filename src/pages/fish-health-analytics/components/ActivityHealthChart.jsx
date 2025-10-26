import React from 'react';
import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import Icon from '../../../components/AppIcon';

const ActivityHealthChart = () => {
  const activityHealthData = [
    { time: '00:00', activity: 15, confidence: 92, health: 85 },
    { time: '04:00', activity: 8, confidence: 89, health: 87 },
    { time: '08:00', activity: 45, confidence: 94, health: 89 },
    { time: '12:00', activity: 78, confidence: 96, health: 91 },
    { time: '16:00', activity: 65, confidence: 93, health: 88 },
    { time: '20:00', activity: 32, confidence: 91, health: 86 }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
          <p className="font-medium text-foreground mb-2">{label}</p>
          {payload?.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry?.color }}>
              {entry?.name}: {entry?.value}{entry?.name === 'Activity Level' ? ' units' : '%'}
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
          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="Activity" size={18} className="text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Activity vs Health Prediction</h3>
            <p className="text-sm text-muted-foreground">24-hour behavioral analysis with AI confidence</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <select className="text-sm border border-border rounded-md px-3 py-1 bg-background text-foreground">
            <option>All Species</option>
            <option>Salmon</option>
            <option>Trout</option>
            <option>Bass</option>
          </select>
          <select className="text-sm border border-border rounded-md px-3 py-1 bg-background text-foreground">
            <option>All Ages</option>
            <option>Juvenile</option>
            <option>Adult</option>
            <option>Mature</option>
          </select>
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={activityHealthData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis 
              dataKey="time" 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#64748B' }}
            />
            <YAxis 
              yAxisId="left"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#64748B' }}
              domain={[0, 100]}
            />
            <YAxis 
              yAxisId="right"
              orientation="right"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#64748B' }}
              domain={[80, 100]}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Bar
              yAxisId="left"
              dataKey="activity"
              fill="#0891B2"
              name="Activity Level"
              radius={[2, 2, 0, 0]}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="confidence"
              stroke="#059669"
              strokeWidth={3}
              dot={{ fill: '#059669', strokeWidth: 2, r: 5 }}
              name="AI Confidence"
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="health"
              stroke="#F59E0B"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={{ fill: '#F59E0B', strokeWidth: 2, r: 4 }}
              name="Health Score"
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-4 gap-4 mt-6 pt-4 border-t border-border">
        <div className="text-center">
          <div className="text-lg font-semibold text-foreground">47</div>
          <div className="text-xs text-muted-foreground">Avg Activity</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-success">92.5%</div>
          <div className="text-xs text-muted-foreground">Avg Confidence</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-warning">87.7%</div>
          <div className="text-xs text-muted-foreground">Avg Health</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-primary">2,847</div>
          <div className="text-xs text-muted-foreground">Fish Monitored</div>
        </div>
      </div>
    </div>
  );
};

export default ActivityHealthChart;