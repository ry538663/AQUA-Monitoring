import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SensorStatus = ({ sensors, onRefresh, lastRefresh }) => {
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [filterStatus, setFilterStatus] = useState('all');

  const statusOptions = [
    { label: 'All', value: 'all' },
    { label: 'Online', value: 'online' },
    { label: 'Offline', value: 'offline' },
    { label: 'Warning', value: 'warning' }
  ];

  const filteredSensors = sensors?.filter(sensor => 
    filterStatus === 'all' || sensor?.status === filterStatus
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'online': return 'text-success bg-success/10 border-success/20';
      case 'offline': return 'text-error bg-error/10 border-error/20';
      case 'warning': return 'text-warning bg-warning/10 border-warning/20';
      default: return 'text-muted-foreground bg-muted/10 border-border';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'online': return 'Wifi';
      case 'offline': return 'WifiOff';
      case 'warning': return 'AlertTriangle';
      default: return 'HelpCircle';
    }
  };

  const formatLastSeen = (timestamp) => {
    const now = new Date();
    const lastSeen = new Date(timestamp);
    const diffMs = now - lastSeen;
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)}h ago`;
    return lastSeen?.toLocaleDateString();
  };

  const getSignalStrength = (strength) => {
    if (strength >= 80) return { bars: 4, color: 'text-success' };
    if (strength >= 60) return { bars: 3, color: 'text-success' };
    if (strength >= 40) return { bars: 2, color: 'text-warning' };
    if (strength >= 20) return { bars: 1, color: 'text-error' };
    return { bars: 0, color: 'text-muted-foreground' };
  };

  const SignalBars = ({ strength }) => {
    const signal = getSignalStrength(strength);
    return (
      <div className="flex items-end space-x-0.5">
        {[1, 2, 3, 4]?.map((bar) => (
          <div
            key={bar}
            className={`
              w-1 transition-colors
              ${bar <= signal?.bars ? signal?.color : 'text-muted-foreground/30'}
              ${bar === 1 ? 'h-1' : bar === 2 ? 'h-2' : bar === 3 ? 'h-3' : 'h-4'}
              bg-current
            `}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="bg-card rounded-lg border border-border">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold text-foreground">Sensor Network</h3>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={onRefresh}
              iconName="RefreshCw"
              iconPosition="left"
            >
              Refresh
            </Button>
            <div className="flex border border-border rounded-md">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
                iconName="Grid3X3"
              />
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
                iconName="List"
              />
            </div>
          </div>
        </div>

        {/* Status Filters */}
        <div className="flex space-x-1">
          {statusOptions?.map((option) => (
            <Button
              key={option?.value}
              variant={filterStatus === option?.value ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setFilterStatus(option?.value)}
              className="text-xs"
            >
              {option?.label}
            </Button>
          ))}
        </div>
      </div>
      {/* Sensor Grid/List */}
      <div className="p-4">
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredSensors?.map((sensor) => (
              <div
                key={sensor?.id}
                className={`
                  p-3 rounded-md border transition-smooth hover:shadow-sm
                  ${getStatusColor(sensor?.status)}
                `}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Icon name={getStatusIcon(sensor?.status)} size={16} />
                    <span className="text-sm font-medium text-foreground">
                      {sensor?.name}
                    </span>
                  </div>
                  <SignalBars strength={sensor?.signalStrength} />
                </div>

                <div className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Location:</span>
                    <span className="text-foreground">{sensor?.location}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Type:</span>
                    <span className="text-foreground">{sensor?.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Last Seen:</span>
                    <span className="text-foreground">{formatLastSeen(sensor?.lastSeen)}</span>
                  </div>
                  {sensor?.batteryLevel && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Battery:</span>
                      <span className={`
                        ${sensor?.batteryLevel < 20 ? 'text-error' : 
                          sensor?.batteryLevel < 50 ? 'text-warning' : 'text-success'}
                      `}>
                        {sensor?.batteryLevel}%
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {filteredSensors?.map((sensor) => (
              <div
                key={sensor?.id}
                className={`
                  p-3 rounded-md border transition-smooth hover:shadow-sm
                  ${getStatusColor(sensor?.status)}
                `}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Icon name={getStatusIcon(sensor?.status)} size={16} />
                    <div>
                      <p className="text-sm font-medium text-foreground">{sensor?.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {sensor?.location} • {sensor?.type}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 text-xs">
                    <div className="text-center">
                      <p className="text-muted-foreground">Signal</p>
                      <SignalBars strength={sensor?.signalStrength} />
                    </div>
                    {sensor?.batteryLevel && (
                      <div className="text-center">
                        <p className="text-muted-foreground">Battery</p>
                        <p className={`
                          font-medium
                          ${sensor?.batteryLevel < 20 ? 'text-error' : 
                            sensor?.batteryLevel < 50 ? 'text-warning' : 'text-success'}
                        `}>
                          {sensor?.batteryLevel}%
                        </p>
                      </div>
                    )}
                    <div className="text-center">
                      <p className="text-muted-foreground">Last Seen</p>
                      <p className="text-foreground font-medium">
                        {formatLastSeen(sensor?.lastSeen)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredSensors?.length === 0 && (
          <div className="text-center py-8">
            <Icon name="Wifi" size={32} className="text-muted-foreground mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">No sensors found for selected filter</p>
          </div>
        )}
      </div>
      {/* Footer */}
      <div className="p-3 border-t border-border bg-muted/30">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>
            {filteredSensors?.filter(s => s?.status === 'online')?.length} of {sensors?.length} sensors online
          </span>
          <span>Last refresh: {formatLastSeen(lastRefresh)}</span>
        </div>
      </div>
    </div>
  );
};

export default SensorStatus;