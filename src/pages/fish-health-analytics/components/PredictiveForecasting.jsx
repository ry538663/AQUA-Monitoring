import React from 'react';
import { Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import Icon from '../../../components/AppIcon';

const PredictiveForecasting = () => {
  const forecastData = [
    { time: '00:00', actual: 87, predicted: null, upper: null, lower: null },
    { time: '04:00', actual: 89, predicted: null, upper: null, lower: null },
    { time: '08:00', actual: 91, predicted: null, upper: null, lower: null },
    { time: '12:00', actual: 88, predicted: null, upper: null, lower: null },
    { time: '16:00', actual: 86, predicted: null, upper: null, lower: null },
    { time: '20:00', actual: 85, predicted: null, upper: null, lower: null },
    { time: 'Now', actual: 87, predicted: 87, upper: 92, lower: 82 },
    { time: '+4h', actual: null, predicted: 89, upper: 94, lower: 84 },
    { time: '+8h', actual: null, predicted: 91, upper: 96, lower: 86 },
    { time: '+12h', actual: null, predicted: 88, upper: 93, lower: 83 },
    { time: '+16h', actual: null, predicted: 86, upper: 91, lower: 81 },
    { time: '+20h', actual: null, predicted: 84, upper: 89, lower: 79 },
    { time: '+24h', actual: null, predicted: 82, upper: 87, lower: 77 },
    { time: '+28h', actual: null, predicted: 85, upper: 90, lower: 80 },
    { time: '+32h', actual: null, predicted: 87, upper: 92, lower: 82 },
    { time: '+36h', actual: null, predicted: 89, upper: 94, lower: 84 },
    { time: '+40h', actual: null, predicted: 91, upper: 96, lower: 86 },
    { time: '+44h', actual: null, predicted: 88, upper: 93, lower: 83 },
    { time: '+48h', actual: null, predicted: 86, upper: 91, lower: 81 }
  ];

  const modelInfo = {
    type: "LSTM Neural Network",
    accuracy: 92.4,
    mse: 2.1,
    lastTrained: "6 hours ago",
    confidence: 87.5,
    features: 12
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
          <p className="font-medium text-foreground mb-2">{label}</p>
          {payload?.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry?.color }}>
              {entry?.name}: {entry?.value ? `${entry?.value}%` : 'N/A'}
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
            <Icon name="TrendingUp" size={18} className="text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">48-Hour Health Forecasting</h3>
            <p className="text-sm text-muted-foreground">LSTM model predictions with uncertainty bands</p>
          </div>
        </div>
        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
          <Icon name="Zap" size={14} />
          <span>Model retraining in 18h</span>
        </div>
      </div>
      <div className="h-80 mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={forecastData}>
            <defs>
              <linearGradient id="uncertaintyGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0891B2" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#0891B2" stopOpacity={0.05}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis 
              dataKey="time" 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: '#64748B' }}
              interval={2}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#64748B' }}
              domain={[70, 100]}
            />
            <Tooltip content={<CustomTooltip />} />
            
            {/* Uncertainty band */}
            <Area
              type="monotone"
              dataKey="upper"
              stroke="none"
              fill="url(#uncertaintyGradient)"
              name="Upper Bound"
            />
            <Area
              type="monotone"
              dataKey="lower"
              stroke="none"
              fill="url(#uncertaintyGradient)"
              name="Lower Bound"
            />
            
            {/* Actual values */}
            <Line
              type="monotone"
              dataKey="actual"
              stroke="#059669"
              strokeWidth={3}
              dot={{ fill: '#059669', strokeWidth: 2, r: 5 }}
              connectNulls={false}
              name="Actual Health Score"
            />
            
            {/* Predicted values */}
            <Line
              type="monotone"
              dataKey="predicted"
              stroke="#0891B2"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={{ fill: '#0891B2', strokeWidth: 2, r: 4 }}
              connectNulls={false}
              name="Predicted Health Score"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-2 gap-6">
        <div>
          <h4 className="font-medium text-foreground mb-3">Model Performance</h4>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Model Type</span>
              <span className="font-medium text-foreground">{modelInfo?.type}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Accuracy</span>
              <span className="font-medium text-foreground">{modelInfo?.accuracy}%</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">MSE</span>
              <span className="font-medium text-foreground">{modelInfo?.mse}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Features</span>
              <span className="font-medium text-foreground">{modelInfo?.features}</span>
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-medium text-foreground mb-3">Prediction Summary</h4>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Current Score</span>
              <span className="font-medium text-foreground">87%</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">24h Forecast</span>
              <span className="font-medium text-warning">82%</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">48h Forecast</span>
              <span className="font-medium text-foreground">86%</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Confidence</span>
              <span className="font-medium text-foreground">{modelInfo?.confidence}%</span>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4 p-3 bg-warning/10 rounded-lg border border-warning/20">
        <div className="flex items-start space-x-2">
          <Icon name="AlertTriangle" size={16} className="text-warning mt-0.5" />
          <div>
            <p className="text-sm font-medium text-warning">Prediction Alert</p>
            <p className="text-xs text-muted-foreground mt-1">
              Model predicts a 5-point health score decline in the next 24 hours. Consider preventive measures.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PredictiveForecasting;