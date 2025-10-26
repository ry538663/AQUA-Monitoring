import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AlertFeed = ({ alerts, onAcknowledge, onViewDetails }) => {
  const [filter, setFilter] = useState('all');
  const [expandedAlert, setExpandedAlert] = useState(null);

  const filterOptions = [
    { label: 'All', value: 'all' },
    { label: 'Critical', value: 'critical' },
    { label: 'Warning', value: 'warning' },
    { label: 'Info', value: 'info' }
  ];

  const filteredAlerts = alerts?.filter(alert => 
    filter === 'all' || alert?.severity === filter
  );

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'critical': return 'AlertTriangle';
      case 'warning': return 'AlertCircle';
      case 'info': return 'Info';
      default: return 'Bell';
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'text-error bg-error/10 border-error/20';
      case 'warning': return 'text-warning bg-warning/10 border-warning/20';
      case 'info': return 'text-primary bg-primary/10 border-primary/20';
      default: return 'text-muted-foreground bg-muted/10 border-border';
    }
  };

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const alertTime = new Date(timestamp);
    const diffMs = now - alertTime;
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)}h ago`;
    return alertTime?.toLocaleDateString();
  };

  return (
    <div className="bg-card rounded-lg border border-border">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold text-foreground">Live Alerts</h3>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse-subtle" />
            <span className="text-xs text-muted-foreground">Live</span>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex space-x-1">
          {filterOptions?.map((option) => (
            <Button
              key={option?.value}
              variant={filter === option?.value ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setFilter(option?.value)}
              className="text-xs"
            >
              {option?.label}
            </Button>
          ))}
        </div>
      </div>
      {/* Alert List */}
      <div className="max-h-96 overflow-y-auto">
        {filteredAlerts?.length === 0 ? (
          <div className="p-6 text-center">
            <Icon name="CheckCircle" size={32} className="text-success mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">No alerts for selected filter</p>
          </div>
        ) : (
          <div className="space-y-1 p-2">
            {filteredAlerts?.map((alert) => (
              <div
                key={alert?.id}
                className={`
                  p-3 rounded-md border transition-smooth cursor-pointer
                  ${getSeverityColor(alert?.severity)}
                  ${expandedAlert === alert?.id ? 'ring-2 ring-primary/20' : ''}
                  ${alert?.acknowledged ? 'opacity-60' : ''}
                `}
                onClick={() => setExpandedAlert(expandedAlert === alert?.id ? null : alert?.id)}
              >
                {/* Alert Header */}
                <div className="flex items-start space-x-3">
                  <Icon 
                    name={getSeverityIcon(alert?.severity)} 
                    size={16} 
                    className="mt-0.5 flex-shrink-0"
                  />
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-foreground truncate">
                        {alert?.title}
                      </p>
                      <span className="text-xs text-muted-foreground ml-2">
                        {formatTimestamp(alert?.timestamp)}
                      </span>
                    </div>
                    
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                      {alert?.message}
                    </p>
                    
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                        <Icon name="MapPin" size={12} />
                        <span>{alert?.location}</span>
                      </div>
                      
                      {alert?.acknowledged && (
                        <div className="flex items-center space-x-1 text-xs text-success">
                          <Icon name="Check" size={12} />
                          <span>Acknowledged</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Expanded Content */}
                {expandedAlert === alert?.id && (
                  <div className="mt-3 pt-3 border-t border-border/50">
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Parameter:</span>
                        <span className="text-foreground font-medium">{alert?.parameter}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Current Value:</span>
                        <span className="text-foreground font-medium">{alert?.currentValue}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Threshold:</span>
                        <span className="text-foreground font-medium">{alert?.threshold}</span>
                      </div>
                      {alert?.recommendation && (
                        <div className="mt-2 p-2 bg-muted/30 rounded text-xs">
                          <span className="font-medium">Recommendation: </span>
                          {alert?.recommendation}
                        </div>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-2 mt-3">
                      {!alert?.acknowledged && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={(e) => {
                            e?.stopPropagation();
                            onAcknowledge(alert?.id);
                          }}
                          iconName="Check"
                          iconPosition="left"
                        >
                          Acknowledge
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e?.stopPropagation();
                          onViewDetails(alert?.id);
                        }}
                        iconName="ExternalLink"
                        iconPosition="left"
                      >
                        Details
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
      {/* Footer */}
      <div className="p-3 border-t border-border bg-muted/30">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{filteredAlerts?.length} alerts</span>
          <Button variant="ghost" size="sm" className="text-xs">
            View All History
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AlertFeed;