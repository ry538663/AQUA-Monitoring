import React from 'react';
import Icon from '../../../components/AppIcon';

const MetricCard = ({ 
  title, 
  value, 
  unit, 
  status, 
  trend, 
  trendValue, 
  icon, 
  threshold,
  lastUpdate 
}) => {
  const getStatusColor = () => {
    switch (status) {
      case 'critical': return 'text-error border-error/20 bg-error/5';
      case 'warning': return 'text-warning border-warning/20 bg-warning/5';
      case 'normal': return 'text-success border-success/20 bg-success/5';
      default: return 'text-muted-foreground border-border bg-card';
    }
  };

  const getTrendIcon = () => {
    if (trend === 'up') return 'TrendingUp';
    if (trend === 'down') return 'TrendingDown';
    return 'Minus';
  };

  const getTrendColor = () => {
    if (trend === 'up') return 'text-success';
    if (trend === 'down') return 'text-error';
    return 'text-muted-foreground';
  };

  return (
    <div className={`
      relative p-4 rounded-lg border transition-smooth hover:shadow-md
      ${getStatusColor()}
    `}>
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <Icon name={icon} size={20} className="text-primary" />
          <h3 className="text-sm font-medium text-foreground">{title}</h3>
        </div>
        <div className={`
          w-2 h-2 rounded-full animate-pulse-subtle
          ${status === 'critical' ? 'bg-error' : status === 'warning' ? 'bg-warning' : 'bg-success'}
        `} />
      </div>

      {/* Value */}
      <div className="mb-2">
        <div className="flex items-baseline space-x-1">
          <span className="text-2xl font-semibold text-foreground">{value}</span>
          <span className="text-sm text-muted-foreground">{unit}</span>
        </div>
      </div>

      {/* Trend */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-1">
          <Icon name={getTrendIcon()} size={14} className={getTrendColor()} />
          <span className={`text-xs font-medium ${getTrendColor()}`}>
            {trendValue}
          </span>
        </div>
        <span className="text-xs text-muted-foreground">
          {lastUpdate}
        </span>
      </div>

      {/* Threshold indicator */}
      {threshold && (
        <div className="mt-2 pt-2 border-t border-border/50">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Threshold</span>
            <span>{threshold}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default MetricCard;