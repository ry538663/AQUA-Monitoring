import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';
import Select from './Select';

const Header = () => {
  const location = useLocation();
  const [isConnected, setIsConnected] = useState(true);
  const [alertCount, setAlertCount] = useState(0);
  const [alertSeverity, setAlertSeverity] = useState('none');
  const [selectedPond, setSelectedPond] = useState('pond-1');
  const [showAlertModal, setShowAlertModal] = useState(false);

  const navigationItems = [
    {
      label: 'Real-Time Monitoring',
      path: '/real-time-monitoring',
      icon: 'Activity'
    },
    {
      label: 'Fish Health Analytics',
      path: '/fish-health-analytics',
      icon: 'Heart'
    },
    {
      label: 'Production Performance',
      path: '/production-performance',
      icon: 'TrendingUp'
    },
    {
      label: 'Water Quality Insights',
      path: '/water-quality-insights',
      icon: 'Droplets'
    }
  ];

  const pondOptions = [
    { value: 'pond-1', label: 'Pond 1 - Main Production' },
    { value: 'pond-2', label: 'Pond 2 - Nursery' },
    { value: 'pond-3', label: 'Pond 3 - Breeding' },
    { value: 'pond-4', label: 'Pond 4 - Quarantine' },
    { value: 'pond-5', label: 'Pond 5 - Research' }
  ];

  // Simulate WebSocket connection status
  useEffect(() => {
    const interval = setInterval(() => {
      setIsConnected(Math.random() > 0.1);
      setAlertCount(Math.floor(Math.random() * 5));
      const severities = ['none', 'low', 'medium', 'high'];
      setAlertSeverity(severities?.[Math.floor(Math.random() * severities?.length)]);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getConnectionStatusColor = () => {
    return isConnected ? 'text-success' : 'text-error';
  };

  const getAlertBadgeColor = () => {
    switch (alertSeverity) {
      case 'high': return 'bg-error text-error-foreground';
      case 'medium': return 'bg-warning text-warning-foreground';
      case 'low': return 'bg-accent text-accent-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const isActiveTab = (path) => {
    return location?.pathname === path;
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-100 bg-card border-b border-border">
        <div className="flex items-center justify-between h-16 px-6">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-6">
            <Link to="/real-time-monitoring" className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Icon name="Waves" size={20} color="white" />
              </div>
              <span className="text-xl font-semibold text-foreground">AquaHealth Monitor</span>
            </Link>

            {/* Pond Selector */}
            <div className="w-64">
              <Select
                options={pondOptions}
                value={selectedPond}
                onChange={setSelectedPond}
                placeholder="Select pond"
                className="border-0 bg-muted/50"
              />
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="flex items-center space-x-1">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                className={`
                  flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-smooth
                  ${isActiveTab(item?.path)
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                  }
                `}
              >
                <Icon name={item?.icon} size={16} />
                <span>{item?.label}</span>
              </Link>
            ))}
          </nav>

          {/* Status Indicators */}
          <div className="flex items-center space-x-4">
            {/* Connection Status */}
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-success animate-pulse-subtle' : 'bg-error'}`} />
              <span className={`text-xs font-medium ${getConnectionStatusColor()}`}>
                {isConnected ? 'Connected' : 'Disconnected'}
              </span>
            </div>

            {/* Alert Indicator */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowAlertModal(true)}
              className="relative"
            >
              <Icon name="Bell" size={18} />
              {alertCount > 0 && (
                <span className={`
                  absolute -top-1 -right-1 w-5 h-5 rounded-full text-xs font-medium
                  flex items-center justify-center ${getAlertBadgeColor()}
                `}>
                  {alertCount > 9 ? '9+' : alertCount}
                </span>
              )}
            </Button>

            {/* User Menu */}
            <Button variant="ghost" size="sm">
              <Icon name="User" size={18} />
            </Button>
          </div>
        </div>
      </header>
      {/* Alert Modal */}
      {showAlertModal && (
        <div className="fixed inset-0 z-200 flex items-center justify-center">
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-glass"
            onClick={() => setShowAlertModal(false)}
          />
          <div className="relative bg-card rounded-lg shadow-xl p-6 w-full max-w-md mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">System Alerts</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowAlertModal(false)}
              >
                <Icon name="X" size={16} />
              </Button>
            </div>
            
            <div className="space-y-3">
              {alertCount === 0 ? (
                <p className="text-muted-foreground text-sm">No active alerts</p>
              ) : (
                Array.from({ length: Math.min(alertCount, 3) })?.map((_, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 bg-muted/30 rounded-md">
                    <Icon 
                      name={alertSeverity === 'high' ? 'AlertTriangle' : 'Info'} 
                      size={16} 
                      className={alertSeverity === 'high' ? 'text-error' : 'text-warning'}
                    />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">
                        {alertSeverity === 'high' ? 'Critical Alert' : 'Warning'}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {alertSeverity === 'high' ?'Oxygen levels below critical threshold in Pond 2' :'Temperature variance detected in Pond 1'
                        }
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>

            {alertCount > 3 && (
              <div className="mt-4 pt-3 border-t border-border">
                <p className="text-xs text-muted-foreground text-center">
                  +{alertCount - 3} more alerts
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Header;