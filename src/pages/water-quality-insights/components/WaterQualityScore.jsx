import React from 'react';
import Icon from '../../../components/AppIcon';

const WaterQualityScore = () => {
  const mockData = {
    overallScore: 87,
    trend: 'improving',
    trendPercentage: 5.2,
    parameters: [
      {
        name: 'Temperature',
        value: 24.5,
        unit: '°C',
        score: 92,
        status: 'optimal',
        target: '22-26°C'
      },
      {
        name: 'pH Level',
        value: 7.2,
        unit: '',
        score: 88,
        status: 'good',
        target: '6.8-7.5'
      },
      {
        name: 'Dissolved Oxygen',
        value: 6.8,
        unit: 'mg/L',
        score: 85,
        status: 'good',
        target: '&gt;6.0 mg/L'
      },
      {
        name: 'Ammonia',
        value: 0.15,
        unit: 'mg/L',
        score: 78,
        status: 'warning',
        target: '&lt;0.1 mg/L'
      },
      {
        name: 'Turbidity',
        value: 12,
        unit: 'NTU',
        score: 90,
        status: 'optimal',
        target: '&lt;15 NTU'
      },
      {
        name: 'Nitrate',
        value: 8.5,
        unit: 'mg/L',
        score: 82,
        status: 'good',
        target: '&lt;10 mg/L'
      }
    ]
  };

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-success';
    if (score >= 80) return 'text-accent';
    if (score >= 70) return 'text-warning';
    return 'text-error';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'optimal': return 'bg-success/10 text-success border-success/20';
      case 'good': return 'bg-accent/10 text-accent border-accent/20';
      case 'warning': return 'bg-warning/10 text-warning border-warning/20';
      case 'critical': return 'bg-error/10 text-error border-error/20';
      default: return 'bg-muted/10 text-muted-foreground border-border';
    }
  };

  const getScoreArc = (score) => {
    const radius = 45;
    const circumference = 2 * Math.PI * radius;
    const strokeDasharray = circumference;
    const strokeDashoffset = circumference - (score / 100) * circumference;
    
    return { strokeDasharray, strokeDashoffset };
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Water Quality Score</h3>
        <div className="flex items-center space-x-2">
          <Icon 
            name={mockData?.trend === 'improving' ? 'TrendingUp' : 'TrendingDown'} 
            size={16} 
            className={mockData?.trend === 'improving' ? 'text-success' : 'text-error'}
          />
          <span className={`text-sm font-medium ${mockData?.trend === 'improving' ? 'text-success' : 'text-error'}`}>
            {mockData?.trendPercentage}%
          </span>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Overall Score Circle */}
        <div className="flex flex-col items-center justify-center">
          <div className="relative w-32 h-32">
            <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
              {/* Background circle */}
              <circle
                cx="50"
                cy="50"
                r="45"
                stroke="currentColor"
                strokeWidth="8"
                fill="transparent"
                className="text-muted/20"
              />
              {/* Progress circle */}
              <circle
                cx="50"
                cy="50"
                r="45"
                stroke="currentColor"
                strokeWidth="8"
                fill="transparent"
                className={getScoreColor(mockData?.overallScore)}
                style={getScoreArc(mockData?.overallScore)}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={`text-2xl font-bold ${getScoreColor(mockData?.overallScore)}`}>
                {mockData?.overallScore}
              </span>
              <span className="text-xs text-muted-foreground">Overall Score</span>
            </div>
          </div>
          <div className="mt-4 text-center">
            <p className="text-sm text-muted-foreground">Last updated</p>
            <p className="text-xs text-muted-foreground">Oct 26, 2025 4:25 PM</p>
          </div>
        </div>

        {/* Parameter Breakdown */}
        <div className="space-y-3">
          {mockData?.parameters?.map((param, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-md">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-foreground">{param?.name}</span>
                  <span className={`text-sm font-semibold ${getScoreColor(param?.score)}`}>
                    {param?.score}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    {param?.value}{param?.unit}
                  </span>
                  <span className={`text-xs px-2 py-1 rounded-full border ${getStatusColor(param?.status)}`}>
                    {param?.status}
                  </span>
                </div>
                <div className="mt-1">
                  <div className="w-full bg-muted/50 rounded-full h-1.5">
                    <div 
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        param?.score >= 90 ? 'bg-success' :
                        param?.score >= 80 ? 'bg-accent' :
                        param?.score >= 70 ? 'bg-warning' : 'bg-error'
                      }`}
                      style={{ width: `${param?.score}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Target Ranges */}
      <div className="mt-6 pt-4 border-t border-border">
        <h4 className="text-sm font-medium text-foreground mb-3">Target Ranges</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {mockData?.parameters?.map((param, index) => (
            <div key={index} className="text-xs">
              <span className="text-muted-foreground">{param?.name}:</span>
              <span className="ml-1 text-foreground font-medium" dangerouslySetInnerHTML={{ __html: param?.target }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WaterQualityScore;