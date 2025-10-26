import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const AnomalyDetectionTimeline = () => {
  const [selectedSeverity, setSelectedSeverity] = useState('all');
  const [timeFilter, setTimeFilter] = useState('24h');

  const mockAnomalies = [
    {
      id: 1,
      timestamp: '2025-10-26T15:45:00Z',
      severity: 'high',
      type: 'Parameter Spike',
      parameters: ['Ammonia', 'Temperature'],
      description: 'Sudden ammonia spike detected with concurrent temperature rise',
      value: 'Ammonia: 0.25 mg/L (150% above threshold)',
      duration: '15 minutes',
      status: 'active',
      confidence: 94,
      rootCause: 'Potential equipment malfunction or organic matter decomposition',
      recommendations: [
        'Increase aeration immediately',
        'Check filtration system',
        'Monitor fish behavior closely'
      ]
    },
    {
      id: 2,
      timestamp: '2025-10-26T14:20:00Z',
      severity: 'medium',
      type: 'Correlation Anomaly',
      parameters: ['pH', 'Dissolved Oxygen'],
      description: 'Unusual pH-oxygen correlation pattern detected',
      value: 'pH: 8.2, DO: 4.5 mg/L (inverse correlation)',
      duration: '45 minutes',
      status: 'resolved',
      confidence: 87,
      rootCause: 'Possible algae bloom or photosynthetic activity disruption',
      recommendations: [
        'Adjust lighting schedule',
        'Monitor algae levels',
        'Consider water exchange'
      ]
    },
    {
      id: 3,
      timestamp: '2025-10-26T12:10:00Z',
      severity: 'low',
      type: 'Gradual Drift',
      parameters: ['Turbidity'],
      description: 'Gradual increase in turbidity over extended period',
      value: 'Turbidity: 18 NTU (20% above normal)',
      duration: '2 hours',
      status: 'monitoring',
      confidence: 76,
      rootCause: 'Sediment disturbance or increased feeding activity',
      recommendations: [
        'Review feeding schedule',
        'Check bottom cleaning system',
        'Monitor settlement patterns'
      ]
    },
    {
      id: 4,
      timestamp: '2025-10-26T10:30:00Z',
      severity: 'high',
      type: 'Multi-Parameter Event',
      parameters: ['Temperature', 'pH', 'Dissolved Oxygen'],
      description: 'Coordinated changes across multiple parameters',
      value: 'Temp: +3°C, pH: -0.5, DO: -2.1 mg/L',
      duration: '30 minutes',
      status: 'resolved',
      confidence: 91,
      rootCause: 'Weather event or system shock (power fluctuation)',
      recommendations: [
        'Verify backup systems',
        'Check environmental controls',
        'Review power supply stability'
      ]
    },
    {
      id: 5,
      timestamp: '2025-10-26T08:15:00Z',
      severity: 'medium',
      type: 'Cyclic Pattern Break',
      parameters: ['Temperature'],
      description: 'Expected diurnal temperature pattern disrupted',
      value: 'Temperature variance: ±1.5°C from expected',
      duration: '1 hour',
      status: 'resolved',
      confidence: 82,
      rootCause: 'Heating system irregularity or external weather influence',
      recommendations: [
        'Calibrate heating system',
        'Check insulation integrity',
        'Monitor weather conditions'
      ]
    }
  ];

  const severityFilters = [
    { id: 'all', name: 'All Severities', count: mockAnomalies?.length },
    { id: 'high', name: 'High', count: mockAnomalies?.filter(a => a?.severity === 'high')?.length },
    { id: 'medium', name: 'Medium', count: mockAnomalies?.filter(a => a?.severity === 'medium')?.length },
    { id: 'low', name: 'Low', count: mockAnomalies?.filter(a => a?.severity === 'low')?.length }
  ];

  const timeFilters = [
    { id: '24h', name: 'Last 24 Hours' },
    { id: '7d', name: 'Last 7 Days' },
    { id: '30d', name: 'Last 30 Days' }
  ];

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'bg-error text-error-foreground border-error';
      case 'medium': return 'bg-warning text-warning-foreground border-warning';
      case 'low': return 'bg-accent text-accent-foreground border-accent';
      default: return 'bg-muted text-muted-foreground border-border';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'high': return 'AlertTriangle';
      case 'medium': return 'AlertCircle';
      case 'low': return 'Info';
      default: return 'Circle';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-error/10 text-error border-error/20';
      case 'resolved': return 'bg-success/10 text-success border-success/20';
      case 'monitoring': return 'bg-warning/10 text-warning border-warning/20';
      default: return 'bg-muted/10 text-muted-foreground border-border';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'Parameter Spike': return 'TrendingUp';
      case 'Correlation Anomaly': return 'GitBranch';
      case 'Gradual Drift': return 'Activity';
      case 'Multi-Parameter Event': return 'Layers';
      case 'Cyclic Pattern Break': return 'RotateCcw';
      default: return 'AlertCircle';
    }
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    return date?.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getTimeAgo = (timestamp) => {
    const now = new Date();
    const past = new Date(timestamp);
    const diffMinutes = Math.floor((now - past) / (1000 * 60));
    
    if (diffMinutes < 60) return `${diffMinutes}m ago`;
    if (diffMinutes < 1440) return `${Math.floor(diffMinutes / 60)}h ago`;
    return `${Math.floor(diffMinutes / 1440)}d ago`;
  };

  const filteredAnomalies = mockAnomalies?.filter(anomaly => {
    if (selectedSeverity !== 'all' && anomaly?.severity !== selectedSeverity) {
      return false;
    }
    return true;
  });

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6 space-y-4 lg:space-y-0">
        <h3 className="text-lg font-semibold text-foreground">Anomaly Detection Timeline</h3>
        
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
          {/* Severity Filter */}
          <select
            value={selectedSeverity}
            onChange={(e) => setSelectedSeverity(e?.target?.value)}
            className="px-3 py-2 bg-muted/50 border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {severityFilters?.map(filter => (
              <option key={filter?.id} value={filter?.id}>
                {filter?.name} ({filter?.count})
              </option>
            ))}
          </select>

          {/* Time Filter */}
          <select
            value={timeFilter}
            onChange={(e) => setTimeFilter(e?.target?.value)}
            className="px-3 py-2 bg-muted/50 border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {timeFilters?.map(filter => (
              <option key={filter?.id} value={filter?.id}>
                {filter?.name}
              </option>
            ))}
          </select>
        </div>
      </div>
      {/* Summary Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="p-3 bg-error/10 rounded-md border border-error/20">
          <div className="text-lg font-semibold text-error">
            {mockAnomalies?.filter(a => a?.status === 'active')?.length}
          </div>
          <div className="text-xs text-muted-foreground">Active Anomalies</div>
        </div>
        <div className="p-3 bg-success/10 rounded-md border border-success/20">
          <div className="text-lg font-semibold text-success">
            {mockAnomalies?.filter(a => a?.status === 'resolved')?.length}
          </div>
          <div className="text-xs text-muted-foreground">Resolved Today</div>
        </div>
        <div className="p-3 bg-warning/10 rounded-md border border-warning/20">
          <div className="text-lg font-semibold text-warning">
            {mockAnomalies?.filter(a => a?.status === 'monitoring')?.length}
          </div>
          <div className="text-xs text-muted-foreground">Under Monitoring</div>
        </div>
        <div className="p-3 bg-muted/30 rounded-md">
          <div className="text-lg font-semibold text-foreground">
            {(mockAnomalies?.reduce((sum, a) => sum + a?.confidence, 0) / mockAnomalies?.length)?.toFixed(0)}%
          </div>
          <div className="text-xs text-muted-foreground">Avg Confidence</div>
        </div>
      </div>
      {/* Timeline */}
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {filteredAnomalies?.map((anomaly, index) => (
          <div key={anomaly?.id} className="relative">
            {/* Timeline connector */}
            {index < filteredAnomalies?.length - 1 && (
              <div className="absolute left-6 top-12 w-0.5 h-8 bg-border"></div>
            )}
            
            <div className="flex space-x-4">
              {/* Timeline dot */}
              <div className={`
                flex-shrink-0 w-12 h-12 rounded-full border-2 flex items-center justify-center
                ${getSeverityColor(anomaly?.severity)}
              `}>
                <Icon name={getSeverityIcon(anomaly?.severity)} size={16} />
              </div>

              {/* Content */}
              <div className="flex-1 pb-4">
                <div className="bg-muted/30 rounded-lg p-4">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <Icon name={getTypeIcon(anomaly?.type)} size={16} className="text-muted-foreground" />
                        <span className="font-medium text-foreground">{anomaly?.type}</span>
                        <div className={`px-2 py-1 rounded-full text-xs border ${getStatusColor(anomaly?.status)}`}>
                          {anomaly?.status}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">{anomaly?.description}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-muted-foreground">{formatTimestamp(anomaly?.timestamp)}</div>
                      <div className="text-xs text-accent font-medium">{getTimeAgo(anomaly?.timestamp)}</div>
                    </div>
                  </div>

                  {/* Parameters */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {anomaly?.parameters?.map((param, paramIndex) => (
                      <span key={paramIndex} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-md border border-primary/20">
                        {param}
                      </span>
                    ))}
                  </div>

                  {/* Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                    <div>
                      <span className="text-xs text-muted-foreground">Value: </span>
                      <span className="text-xs text-foreground font-medium">{anomaly?.value}</span>
                    </div>
                    <div>
                      <span className="text-xs text-muted-foreground">Duration: </span>
                      <span className="text-xs text-foreground font-medium">{anomaly?.duration}</span>
                    </div>
                  </div>

                  {/* Confidence and Root Cause */}
                  <div className="mb-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-muted-foreground">Detection Confidence</span>
                      <span className="text-xs font-medium text-foreground">{anomaly?.confidence}%</span>
                    </div>
                    <div className="w-full bg-muted/50 rounded-full h-1.5">
                      <div 
                        className="h-1.5 rounded-full bg-primary transition-all duration-300"
                        style={{ width: `${anomaly?.confidence}%` }}
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <span className="text-xs text-muted-foreground">Probable Cause: </span>
                    <span className="text-xs text-foreground">{anomaly?.rootCause}</span>
                  </div>

                  {/* Recommendations */}
                  <div>
                    <div className="text-xs text-muted-foreground mb-2">Recommended Actions:</div>
                    <div className="space-y-1">
                      {anomaly?.recommendations?.map((rec, recIndex) => (
                        <div key={recIndex} className="flex items-center space-x-2">
                          <Icon name="ArrowRight" size={12} className="text-accent" />
                          <span className="text-xs text-foreground">{rec}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {filteredAnomalies?.length === 0 && (
        <div className="text-center py-8">
          <Icon name="CheckCircle" size={48} className="text-success mx-auto mb-2" />
          <p className="text-muted-foreground">No anomalies detected for the selected criteria</p>
        </div>
      )}
    </div>
  );
};

export default AnomalyDetectionTimeline;