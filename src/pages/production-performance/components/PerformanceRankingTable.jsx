import React from 'react';
import Icon from '../../../components/AppIcon';

const PerformanceRankingTable = ({ data }) => {
  const performanceData = [
    {
      id: 1,
      pond: 'Pond 1 - Main Production',
      efficiency: 94.2,
      status: 'excellent',
      yield: '4,200 kg',
      fcr: 1.2,
      mortality: 2.1,
      recommendation: 'Maintain current feeding schedule',
      trend: 'up'
    },
    {
      id: 2,
      pond: 'Pond 3 - Breeding',
      efficiency: 89.7,
      status: 'good',
      yield: '4,000 kg',
      fcr: 1.3,
      mortality: 3.2,
      recommendation: 'Optimize water circulation',
      trend: 'up'
    },
    {
      id: 3,
      pond: 'Pond 5 - Research',
      efficiency: 85.1,
      status: 'good',
      yield: '3,800 kg',
      fcr: 1.4,
      mortality: 4.1,
      recommendation: 'Monitor feed quality',
      trend: 'stable'
    },
    {
      id: 4,
      pond: 'Pond 2 - Nursery',
      efficiency: 78.3,
      status: 'warning',
      yield: '3,600 kg',
      fcr: 1.6,
      mortality: 6.8,
      recommendation: 'Increase aeration frequency',
      trend: 'down'
    },
    {
      id: 5,
      pond: 'Pond 4 - Quarantine',
      efficiency: 72.5,
      status: 'critical',
      yield: '3,400 kg',
      fcr: 1.8,
      mortality: 9.2,
      recommendation: 'Immediate intervention required',
      trend: 'down'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'excellent': return 'bg-success text-success-foreground';
      case 'good': return 'bg-primary text-primary-foreground';
      case 'warning': return 'bg-warning text-warning-foreground';
      case 'critical': return 'bg-error text-error-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up': return { icon: 'TrendingUp', color: 'text-success' };
      case 'down': return { icon: 'TrendingDown', color: 'text-error' };
      default: return { icon: 'Minus', color: 'text-muted-foreground' };
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'excellent': return 'CheckCircle';
      case 'good': return 'CheckCircle';
      case 'warning': return 'AlertTriangle';
      case 'critical': return 'XCircle';
      default: return 'Circle';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Performance Rankings</h3>
          <p className="text-sm text-muted-foreground">Pond efficiency scores and recommendations</p>
        </div>
        <Icon name="Award" size={20} className="text-primary" />
      </div>
      <div className="space-y-4">
        {performanceData?.map((pond, index) => {
          const trendData = getTrendIcon(pond?.trend);
          return (
            <div key={pond?.id} className="border border-border rounded-lg p-4 hover:bg-muted/30 transition-smooth">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center justify-center w-8 h-8 bg-muted rounded-full text-sm font-semibold text-foreground">
                    {index + 1}
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">{pond?.pond}</h4>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(pond?.status)}`}>
                        <Icon name={getStatusIcon(pond?.status)} size={12} className="mr-1" />
                        {pond?.status?.charAt(0)?.toUpperCase() + pond?.status?.slice(1)}
                      </span>
                      <div className="flex items-center space-x-1">
                        <Icon name={trendData?.icon} size={14} className={trendData?.color} />
                        <span className="text-sm font-medium text-foreground">{pond?.efficiency}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 mb-3">
                <div className="text-center">
                  <p className="text-xs text-muted-foreground">Yield</p>
                  <p className="text-sm font-medium text-foreground">{pond?.yield}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-muted-foreground">FCR</p>
                  <p className="text-sm font-medium text-foreground">{pond?.fcr}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-muted-foreground">Mortality</p>
                  <p className="text-sm font-medium text-foreground">{pond?.mortality}%</p>
                </div>
              </div>
              <div className="bg-muted/50 rounded-md p-3">
                <div className="flex items-start space-x-2">
                  <Icon name="Lightbulb" size={14} className="text-accent mt-0.5" />
                  <p className="text-xs text-muted-foreground">{pond?.recommendation}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PerformanceRankingTable;