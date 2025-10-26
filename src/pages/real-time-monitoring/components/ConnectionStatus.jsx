import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ConnectionStatus = ({ 
  isConnected, 
  connectionQuality, 
  lastUpdate, 
  autoRefresh, 
  onToggleAutoRefresh,
  onManualRefresh 
}) => {
  const getConnectionColor = () => {
    if (!isConnected) return 'text-error';
    if (connectionQuality === 'excellent') return 'text-success';
    if (connectionQuality === 'good') return 'text-success';
    if (connectionQuality === 'fair') return 'text-warning';
    return 'text-error';
  };

  const getConnectionIcon = () => {
    if (!isConnected) return 'WifiOff';
    return 'Wifi';
  };

  const getQualityText = () => {
    if (!isConnected) return 'Disconnected';
    return connectionQuality?.charAt(0)?.toUpperCase() + connectionQuality?.slice(1);
  };

  const formatLastUpdate = (timestamp) => {
    const now = new Date();
    const updateTime = new Date(timestamp);
    const diffMs = now - updateTime;
    const diffSecs = Math.floor(diffMs / 1000);
    
    if (diffSecs < 30) return 'Just now';
    if (diffSecs < 60) return `${diffSecs}s ago`;
    const diffMins = Math.floor(diffSecs / 60);
    if (diffMins < 60) return `${diffMins}m ago`;
    return updateTime?.toLocaleTimeString();
  };

  return (
    <div className="bg-card rounded-lg border border-border p-4">
      <div className="flex items-center justify-between">
        {/* Connection Status */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <div className={`
              w-2 h-2 rounded-full
              ${isConnected ? 'bg-success animate-pulse-subtle' : 'bg-error'}
            `} />
            <Icon 
              name={getConnectionIcon()} 
              size={18} 
              className={getConnectionColor()}
            />
            <span className={`text-sm font-medium ${getConnectionColor()}`}>
              {getQualityText()}
            </span>
          </div>

          <div className="h-4 w-px bg-border" />

          <div className="text-xs text-muted-foreground">
            Last update: {formatLastUpdate(lastUpdate)}
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center space-x-2">
          {/* Auto Refresh Toggle */}
          <div className="flex items-center space-x-2">
            <Button
              variant={autoRefresh ? 'default' : 'outline'}
              size="sm"
              onClick={onToggleAutoRefresh}
              iconName={autoRefresh ? 'Pause' : 'Play'}
              iconPosition="left"
            >
              Auto Refresh
            </Button>
          </div>

          {/* Manual Refresh */}
          <Button
            variant="ghost"
            size="sm"
            onClick={onManualRefresh}
            iconName="RefreshCw"
            disabled={!isConnected}
          />
        </div>
      </div>

      {/* Additional Info */}
      {isConnected && (
        <div className="mt-3 pt-3 border-t border-border">
          <div className="grid grid-cols-3 gap-4 text-xs">
            <div className="text-center">
              <p className="text-muted-foreground">Data Rate</p>
              <p className="text-foreground font-medium">30s intervals</p>
            </div>
            <div className="text-center">
              <p className="text-muted-foreground">Latency</p>
              <p className="text-foreground font-medium">
                {connectionQuality === 'excellent' ? '< 100ms' :
                 connectionQuality === 'good' ? '< 200ms' :
                 connectionQuality === 'fair' ? '< 500ms' : '> 500ms'}
              </p>
            </div>
            <div className="text-center">
              <p className="text-muted-foreground">Uptime</p>
              <p className="text-foreground font-medium">99.2%</p>
            </div>
          </div>
        </div>
      )}

      {/* Disconnected State */}
      {!isConnected && (
        <div className="mt-3 pt-3 border-t border-border">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Connection lost. Attempting to reconnect...
            </p>
            <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        </div>
      )}
    </div>
  );
};

export default ConnectionStatus;