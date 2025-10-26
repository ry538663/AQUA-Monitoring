import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import MetricCard from './components/MetricCard';
import ParameterChart from './components/ParameterChart';
import AlertFeed from './components/AlertFeed';
import SensorStatus from './components/SensorStatus';
import ConnectionStatus from './components/ConnectionStatus';

const RealTimeMonitoring = () => {
  const [isConnected, setIsConnected] = useState(true);
  const [connectionQuality, setConnectionQuality] = useState('excellent');
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [timeRange, setTimeRange] = useState('24h');
  const [isLoading, setIsLoading] = useState(false);

  // Mock real-time metrics data
  const [metricsData] = useState([
    {
      title: "Temperature",
      value: "24.5",
      unit: "°C",
      status: "normal",
      trend: "up",
      trendValue: "+0.2°C",
      icon: "Thermometer",
      threshold: "22-26°C",
      lastUpdate: "2s ago"
    },
    {
      title: "pH Level",
      value: "7.2",
      unit: "",
      status: "normal",
      trend: "stable",
      trendValue: "±0.0",
      icon: "Beaker",
      threshold: "6.8-7.5",
      lastUpdate: "5s ago"
    },
    {
      title: "Dissolved Oxygen",
      value: "6.8",
      unit: "mg/L",
      status: "warning",
      trend: "down",
      trendValue: "-0.3 mg/L",
      icon: "Wind",
      threshold: "> 7.0 mg/L",
      lastUpdate: "3s ago"
    },
    {
      title: "Ammonia",
      value: "0.15",
      unit: "mg/L",
      status: "normal",
      trend: "down",
      trendValue: "-0.02 mg/L",
      icon: "Droplets",
      threshold: "< 0.25 mg/L",
      lastUpdate: "1s ago"
    },
    {
      title: "Turbidity",
      value: "12.3",
      unit: "NTU",
      status: "critical",
      trend: "up",
      trendValue: "+2.1 NTU",
      icon: "Eye",
      threshold: "< 10 NTU",
      lastUpdate: "4s ago"
    },
    {
      title: "Nitrate",
      value: "18.7",
      unit: "mg/L",
      status: "normal",
      trend: "stable",
      trendValue: "±0.1 mg/L",
      icon: "Waves",
      threshold: "< 25 mg/L",
      lastUpdate: "6s ago"
    }
  ]);

  // Mock chart data
  const [chartData] = useState(() => {
    const data = [];
    const now = new Date();
    for (let i = 23; i >= 0; i--) {
      const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000);
      data?.push({
        timestamp: timestamp?.toISOString(),
        temperature: 24 + Math.random() * 2 - 1,
        ph: 7.0 + Math.random() * 0.5,
        oxygen: 6.5 + Math.random() * 1.5,
        ammonia: 0.1 + Math.random() * 0.1,
        turbidity: 8 + Math.random() * 6,
        nitrate: 15 + Math.random() * 10
      });
    }
    return data;
  });

  // Chart parameters configuration
  const chartParameters = [
    { key: 'temperature', label: 'Temperature', color: '#ef4444', unit: '°C' },
    { key: 'ph', label: 'pH Level', color: '#3b82f6', unit: '' },
    { key: 'oxygen', label: 'Dissolved Oxygen', color: '#10b981', unit: 'mg/L' },
    { key: 'ammonia', label: 'Ammonia', color: '#f59e0b', unit: 'mg/L' },
    { key: 'turbidity', label: 'Turbidity', color: '#8b5cf6', unit: 'NTU' },
    { key: 'nitrate', label: 'Nitrate', color: '#06b6d4', unit: 'mg/L' }
  ];

  // Mock alerts data
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      title: "Critical Turbidity Level",
      message: "Turbidity has exceeded safe threshold in Pond 1. Immediate attention required.",
      severity: "critical",
      timestamp: new Date(Date.now() - 300000),
      location: "Pond 1 - Main Production",
      parameter: "Turbidity",
      currentValue: "12.3 NTU",
      threshold: "< 10 NTU",
      acknowledged: false,
      recommendation: "Check filtration system and reduce feeding temporarily. Consider water change if levels persist."
    },
    {
      id: 2,
      title: "Oxygen Level Warning",
      message: "Dissolved oxygen approaching minimum threshold in Pond 1.",
      severity: "warning",
      timestamp: new Date(Date.now() - 600000),
      location: "Pond 1 - Main Production",
      parameter: "Dissolved Oxygen",
      currentValue: "6.8 mg/L",
      threshold: "> 7.0 mg/L",
      acknowledged: false,
      recommendation: "Increase aeration and monitor fish behavior. Check aerator functionality."
    },
    {
      id: 3,
      title: "Temperature Fluctuation",
      message: "Temperature variance detected outside normal range.",
      severity: "info",
      timestamp: new Date(Date.now() - 900000),
      location: "Pond 2 - Nursery",
      parameter: "Temperature",
      currentValue: "24.5°C",
      threshold: "22-26°C",
      acknowledged: true,
      recommendation: "Monitor weather conditions and adjust heating system if necessary."
    }
  ]);

  // Mock sensor data
  const [sensors] = useState([
    {
      id: 'temp-001',
      name: 'Temperature Sensor 1',
      type: 'Temperature',
      location: 'Pond 1 - Center',
      status: 'online',
      signalStrength: 85,
      batteryLevel: 78,
      lastSeen: new Date(Date.now() - 30000)
    },
    {
      id: 'ph-001',
      name: 'pH Sensor 1',
      type: 'pH Monitor',
      location: 'Pond 1 - Inlet',
      status: 'online',
      signalStrength: 92,
      batteryLevel: 65,
      lastSeen: new Date(Date.now() - 45000)
    },
    {
      id: 'do-001',
      name: 'DO Sensor 1',
      type: 'Dissolved Oxygen',
      location: 'Pond 1 - Outlet',
      status: 'warning',
      signalStrength: 67,
      batteryLevel: 23,
      lastSeen: new Date(Date.now() - 120000)
    },
    {
      id: 'turb-001',
      name: 'Turbidity Sensor 1',
      type: 'Turbidity',
      location: 'Pond 1 - Deep End',
      status: 'online',
      signalStrength: 78,
      batteryLevel: 89,
      lastSeen: new Date(Date.now() - 15000)
    },
    {
      id: 'nh3-001',
      name: 'Ammonia Sensor 1',
      type: 'Ammonia',
      location: 'Pond 1 - Filter',
      status: 'offline',
      signalStrength: 0,
      batteryLevel: 5,
      lastSeen: new Date(Date.now() - 1800000)
    },
    {
      id: 'no3-001',
      name: 'Nitrate Sensor 1',
      type: 'Nitrate',
      location: 'Pond 1 - Shallow End',
      status: 'online',
      signalStrength: 94,
      batteryLevel: 72,
      lastSeen: new Date(Date.now() - 60000)
    }
  ]);

  // Simulate real-time updates
  useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(() => {
      setLastUpdate(new Date());
      
      // Simulate connection quality changes
      const qualities = ['excellent', 'good', 'fair', 'poor'];
      setConnectionQuality(qualities?.[Math.floor(Math.random() * qualities?.length)]);
      
      // Simulate occasional disconnections
      setIsConnected(Math.random() > 0.05);
    }, 30000);

    return () => clearInterval(interval);
  }, [autoRefresh]);

  const handleAcknowledgeAlert = (alertId) => {
    setAlerts(prev => prev?.map(alert => 
      alert?.id === alertId ? { ...alert, acknowledged: true } : alert
    ));
  };

  const handleViewAlertDetails = (alertId) => {
    console.log('View alert details:', alertId);
    // Implementation for viewing alert details
  };

  const handleRefreshSensors = () => {
    setLastUpdate(new Date());
    console.log('Refreshing sensor data...');
  };

  const handleToggleAutoRefresh = () => {
    setAutoRefresh(prev => !prev);
  };

  const handleManualRefresh = () => {
    setIsLoading(true);
    setLastUpdate(new Date());
    setTimeout(() => setIsLoading(false), 1000);
  };

  const handleTimeRangeChange = (newRange) => {
    setTimeRange(newRange);
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 800);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto p-6 space-y-6">
          {/* Page Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-foreground">Real-Time Monitoring</h1>
              <p className="text-muted-foreground mt-1">
                Live water quality parameters and system status for Pond 1 - Main Production
              </p>
            </div>
          </div>

          {/* Connection Status */}
          <ConnectionStatus
            isConnected={isConnected}
            connectionQuality={connectionQuality}
            lastUpdate={lastUpdate}
            autoRefresh={autoRefresh}
            onToggleAutoRefresh={handleToggleAutoRefresh}
            onManualRefresh={handleManualRefresh}
          />

          {/* Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {metricsData?.map((metric, index) => (
              <MetricCard
                key={index}
                title={metric?.title}
                value={metric?.value}
                unit={metric?.unit}
                status={metric?.status}
                trend={metric?.trend}
                trendValue={metric?.trendValue}
                icon={metric?.icon}
                threshold={metric?.threshold}
                lastUpdate={metric?.lastUpdate}
              />
            ))}
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Charts Section */}
            <div className="xl:col-span-2 space-y-6">
              <ParameterChart
                title="Water Quality Parameters - 24 Hour Trend"
                data={chartData}
                parameters={chartParameters}
                timeRange={timeRange}
                onTimeRangeChange={handleTimeRangeChange}
                isLoading={isLoading}
              />
            </div>

            {/* Alerts Sidebar */}
            <div className="space-y-6">
              <AlertFeed
                alerts={alerts}
                onAcknowledge={handleAcknowledgeAlert}
                onViewDetails={handleViewAlertDetails}
              />
            </div>
          </div>

          {/* Sensor Status */}
          <SensorStatus
            sensors={sensors}
            onRefresh={handleRefreshSensors}
            lastRefresh={lastUpdate}
          />
        </div>
      </main>
    </div>
  );
};

export default RealTimeMonitoring;