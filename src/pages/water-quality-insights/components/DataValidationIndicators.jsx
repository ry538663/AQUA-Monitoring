import React from 'react';
import Icon from '../../../components/AppIcon';

const DataValidationIndicators = () => {
  const mockSensors = [
    {
      id: 'temp-001',
      name: 'Temperature Sensor #1',
      location: 'Pond 1 - Center',
      type: 'Temperature',
      status: 'active',
      accuracy: 98.5,
      lastCalibration: '2025-10-20',
      nextCalibration: '2025-11-20',
      dataQuality: 96,
      batteryLevel: 87,
      signalStrength: 92,
      driftRate: 0.02,
      issues: []
    },
    {
      id: 'ph-002',
      name: 'pH Sensor #2',
      location: 'Pond 1 - Inlet',
      type: 'pH',
      status: 'warning',
      accuracy: 94.2,
      lastCalibration: '2025-10-15',
      nextCalibration: '2025-11-15',
      dataQuality: 89,
      batteryLevel: 45,
      signalStrength: 78,
      driftRate: 0.08,
      issues: ['Low battery', 'Signal interference']
    },
    {
      id: 'do-003',
      name: 'Dissolved Oxygen #3',
      location: 'Pond 1 - Outlet',
      type: 'Dissolved Oxygen',
      status: 'active',
      accuracy: 97.1,
      lastCalibration: '2025-10-22',
      nextCalibration: '2025-11-22',
      dataQuality: 94,
      batteryLevel: 72,
      signalStrength: 88,
      driftRate: 0.04,
      issues: []
    },
    {
      id: 'amm-004',
      name: 'Ammonia Sensor #4',
      location: 'Pond 2 - Center',
      type: 'Ammonia',
      status: 'maintenance',
      accuracy: 85.3,
      lastCalibration: '2025-10-10',
      nextCalibration: '2025-10-28',
      dataQuality: 76,
      batteryLevel: 23,
      signalStrength: 45,
      driftRate: 0.15,
      issues: ['Calibration overdue', 'Low signal', 'High drift rate']
    },
    {
      id: 'turb-005',
      name: 'Turbidity Sensor #5',
      location: 'Pond 2 - Inlet',
      type: 'Turbidity',
      status: 'active',
      accuracy: 96.8,
      lastCalibration: '2025-10-18',
      nextCalibration: '2025-11-18',
      dataQuality: 92,
      batteryLevel: 91,
      signalStrength: 95,
      driftRate: 0.03,
      issues: []
    },
    {
      id: 'nit-006',
      name: 'Nitrate Sensor #6',
      location: 'Pond 2 - Outlet',
      type: 'Nitrate',
      status: 'error',
      accuracy: 0,
      lastCalibration: '2025-10-05',
      nextCalibration: '2025-10-25',
      dataQuality: 0,
      batteryLevel: 0,
      signalStrength: 0,
      driftRate: 0,
      issues: ['Sensor offline', 'Communication failure', 'Power issue']
    }
  ];

  const dataQualityMetrics = {
    overallScore: 84,
    completeness: 92,
    accuracy: 89,
    consistency: 87,
    timeliness: 95,
    validity: 91,
    totalDataPoints: 145632,
    validDataPoints: 134821,
    missingDataPoints: 7234,
    invalidDataPoints: 3577
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-success/10 text-success border-success/20';
      case 'warning': return 'bg-warning/10 text-warning border-warning/20';
      case 'maintenance': return 'bg-accent/10 text-accent border-accent/20';
      case 'error': return 'bg-error/10 text-error border-error/20';
      default: return 'bg-muted/10 text-muted-foreground border-border';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active': return 'CheckCircle';
      case 'warning': return 'AlertTriangle';
      case 'maintenance': return 'Settings';
      case 'error': return 'XCircle';
      default: return 'Circle';
    }
  };

  const getQualityColor = (score) => {
    if (score >= 95) return 'text-success';
    if (score >= 85) return 'text-accent';
    if (score >= 70) return 'text-warning';
    return 'text-error';
  };

  const getBatteryColor = (level) => {
    if (level >= 70) return 'text-success';
    if (level >= 30) return 'text-warning';
    return 'text-error';
  };

  const getBatteryIcon = (level) => {
    if (level >= 75) return 'Battery';
    if (level >= 50) return 'Battery';
    if (level >= 25) return 'Battery';
    return 'BatteryLow';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getDaysUntil = (dateString) => {
    const today = new Date();
    const targetDate = new Date(dateString);
    const diffTime = targetDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="space-y-6">
      {/* Overall Data Quality Score */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">Data Quality Assessment</h3>
          <div className="flex items-center space-x-2">
            <Icon name="Database" size={16} className="text-primary" />
            <span className={`text-lg font-bold ${getQualityColor(dataQualityMetrics?.overallScore)}`}>
              {dataQualityMetrics?.overallScore}%
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          <div className="p-3 bg-muted/30 rounded-md">
            <div className={`text-lg font-semibold ${getQualityColor(dataQualityMetrics?.completeness)}`}>
              {dataQualityMetrics?.completeness}%
            </div>
            <div className="text-xs text-muted-foreground">Completeness</div>
          </div>
          <div className="p-3 bg-muted/30 rounded-md">
            <div className={`text-lg font-semibold ${getQualityColor(dataQualityMetrics?.accuracy)}`}>
              {dataQualityMetrics?.accuracy}%
            </div>
            <div className="text-xs text-muted-foreground">Accuracy</div>
          </div>
          <div className="p-3 bg-muted/30 rounded-md">
            <div className={`text-lg font-semibold ${getQualityColor(dataQualityMetrics?.consistency)}`}>
              {dataQualityMetrics?.consistency}%
            </div>
            <div className="text-xs text-muted-foreground">Consistency</div>
          </div>
          <div className="p-3 bg-muted/30 rounded-md">
            <div className={`text-lg font-semibold ${getQualityColor(dataQualityMetrics?.timeliness)}`}>
              {dataQualityMetrics?.timeliness}%
            </div>
            <div className="text-xs text-muted-foreground">Timeliness</div>
          </div>
          <div className="p-3 bg-muted/30 rounded-md">
            <div className={`text-lg font-semibold ${getQualityColor(dataQualityMetrics?.validity)}`}>
              {dataQualityMetrics?.validity}%
            </div>
            <div className="text-xs text-muted-foreground">Validity</div>
          </div>
          <div className="p-3 bg-muted/30 rounded-md">
            <div className="text-lg font-semibold text-foreground">
              {dataQualityMetrics?.validDataPoints?.toLocaleString()}
            </div>
            <div className="text-xs text-muted-foreground">Valid Points</div>
          </div>
        </div>

        {/* Data Quality Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-3 bg-success/10 rounded-md border border-success/20">
            <div className="text-sm font-medium text-success mb-1">Valid Data</div>
            <div className="text-lg font-bold text-success">
              {((dataQualityMetrics?.validDataPoints / dataQualityMetrics?.totalDataPoints) * 100)?.toFixed(1)}%
            </div>
            <div className="text-xs text-muted-foreground">
              {dataQualityMetrics?.validDataPoints?.toLocaleString()} points
            </div>
          </div>
          <div className="p-3 bg-warning/10 rounded-md border border-warning/20">
            <div className="text-sm font-medium text-warning mb-1">Missing Data</div>
            <div className="text-lg font-bold text-warning">
              {((dataQualityMetrics?.missingDataPoints / dataQualityMetrics?.totalDataPoints) * 100)?.toFixed(1)}%
            </div>
            <div className="text-xs text-muted-foreground">
              {dataQualityMetrics?.missingDataPoints?.toLocaleString()} points
            </div>
          </div>
          <div className="p-3 bg-error/10 rounded-md border border-error/20">
            <div className="text-sm font-medium text-error mb-1">Invalid Data</div>
            <div className="text-lg font-bold text-error">
              {((dataQualityMetrics?.invalidDataPoints / dataQualityMetrics?.totalDataPoints) * 100)?.toFixed(1)}%
            </div>
            <div className="text-xs text-muted-foreground">
              {dataQualityMetrics?.invalidDataPoints?.toLocaleString()} points
            </div>
          </div>
        </div>
      </div>
      {/* Sensor Status Grid */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h4 className="text-md font-semibold text-foreground mb-4">Sensor Network Status</h4>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {mockSensors?.map((sensor) => (
            <div key={sensor?.id} className="p-4 bg-muted/30 rounded-lg border border-border">
              {/* Sensor Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <Icon name={getStatusIcon(sensor?.status)} size={16} className={
                      sensor?.status === 'active' ? 'text-success' :
                      sensor?.status === 'warning' ? 'text-warning' :
                      sensor?.status === 'maintenance' ? 'text-accent' : 'text-error'
                    } />
                    <span className="font-medium text-foreground">{sensor?.name}</span>
                  </div>
                  <div className="text-xs text-muted-foreground">{sensor?.location}</div>
                </div>
                <div className={`px-2 py-1 rounded-full text-xs border ${getStatusColor(sensor?.status)}`}>
                  {sensor?.status}
                </div>
              </div>

              {/* Sensor Metrics */}
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-muted-foreground">Accuracy</span>
                    <span className={`text-xs font-medium ${getQualityColor(sensor?.accuracy)}`}>
                      {sensor?.accuracy}%
                    </span>
                  </div>
                  <div className="w-full bg-muted/50 rounded-full h-1.5">
                    <div 
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        sensor?.accuracy >= 95 ? 'bg-success' :
                        sensor?.accuracy >= 85 ? 'bg-accent' :
                        sensor?.accuracy >= 70 ? 'bg-warning' : 'bg-error'
                      }`}
                      style={{ width: `${sensor?.accuracy}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-muted-foreground">Data Quality</span>
                    <span className={`text-xs font-medium ${getQualityColor(sensor?.dataQuality)}`}>
                      {sensor?.dataQuality}%
                    </span>
                  </div>
                  <div className="w-full bg-muted/50 rounded-full h-1.5">
                    <div 
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        sensor?.dataQuality >= 95 ? 'bg-success' :
                        sensor?.dataQuality >= 85 ? 'bg-accent' :
                        sensor?.dataQuality >= 70 ? 'bg-warning' : 'bg-error'
                      }`}
                      style={{ width: `${sensor?.dataQuality}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Battery and Signal */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <Icon name={getBatteryIcon(sensor?.batteryLevel)} size={14} className={getBatteryColor(sensor?.batteryLevel)} />
                  <span className={`text-xs ${getBatteryColor(sensor?.batteryLevel)}`}>
                    {sensor?.batteryLevel}%
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Wifi" size={14} className="text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">
                    {sensor?.signalStrength}%
                  </span>
                </div>
              </div>

              {/* Calibration Info */}
              <div className="text-xs text-muted-foreground mb-2">
                <div className="flex justify-between">
                  <span>Last calibration:</span>
                  <span>{formatDate(sensor?.lastCalibration)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Next calibration:</span>
                  <span className={getDaysUntil(sensor?.nextCalibration) <= 7 ? 'text-warning' : ''}>
                    {formatDate(sensor?.nextCalibration)} ({getDaysUntil(sensor?.nextCalibration)} days)
                  </span>
                </div>
              </div>

              {/* Issues */}
              {sensor?.issues?.length > 0 && (
                <div className="space-y-1">
                  {sensor?.issues?.map((issue, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <Icon name="AlertCircle" size={12} className="text-warning" />
                      <span className="text-xs text-warning">{issue}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DataValidationIndicators;