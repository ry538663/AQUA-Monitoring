import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

// Import all components
import HealthScoreDistribution from './components/HealthScoreDistribution';
import DiseaseRiskGauge from './components/DiseaseRiskGauge';
import MortalityTrends from './components/MortalityTrends';
import ActivityHealthChart from './components/ActivityHealthChart';
import DiseaseClassification from './components/DiseaseClassification';
import CorrelationHeatmap from './components/CorrelationHeatmap';
import PredictiveForecasting from './components/PredictiveForecasting';
import DateRangePicker from './components/DateRangePicker';
import PondComparisonSelect from './components/PondComparisonSelect';
import ConfidenceThresholdSlider from './components/ConfidenceThresholdSlider';

const FishHealthAnalytics = () => {
  const [selectedDateRange, setSelectedDateRange] = useState(null);
  const [selectedPonds, setSelectedPonds] = useState(['pond-1']);
  const [confidenceThreshold, setConfidenceThreshold] = useState(75);
  const [lastRefresh, setLastRefresh] = useState(new Date());
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Simulate data refresh every 15 minutes
  useEffect(() => {
    const interval = setInterval(() => {
      setLastRefresh(new Date());
    }, 15 * 60 * 1000); // 15 minutes

    return () => clearInterval(interval);
  }, []);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate API call delay
    setTimeout(() => {
      setLastRefresh(new Date());
      setIsRefreshing(false);
    }, 2000);
  };

  const handleDateRangeChange = (range) => {
    setSelectedDateRange(range);
  };

  const handlePondSelectionChange = (ponds) => {
    setSelectedPonds(ponds);
  };

  const handleConfidenceThresholdChange = (threshold) => {
    setConfidenceThreshold(threshold);
  };

  const handleExportReport = () => {
    // Simulate PDF export
    const link = document.createElement('a');
    link.href = '#';
    link.download = `fish-health-report-${new Date()?.toISOString()?.split('T')?.[0]}.pdf`;
    document.body?.appendChild(link);
    link?.click();
    document.body?.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Page Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Fish Health Analytics</h1>
              <p className="text-muted-foreground mt-2">
                AI-powered predictive insights and comprehensive health monitoring
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-sm text-muted-foreground">
                Last updated: {lastRefresh?.toLocaleTimeString()}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                loading={isRefreshing}
                iconName="RefreshCw"
                iconPosition="left"
              >
                Refresh Data
              </Button>
              <Button
                variant="default"
                size="sm"
                onClick={handleExportReport}
                iconName="Download"
                iconPosition="left"
              >
                Export Report
              </Button>
            </div>
          </div>

          {/* Control Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div className="bg-card rounded-lg border border-border p-4">
              <h3 className="font-medium text-foreground mb-3">Date Range</h3>
              <DateRangePicker onDateRangeChange={handleDateRangeChange} />
            </div>
            
            <div className="bg-card rounded-lg border border-border p-4">
              <h3 className="font-medium text-foreground mb-3">Pond Comparison</h3>
              <PondComparisonSelect onSelectionChange={handlePondSelectionChange} />
            </div>
            
            <div>
              <ConfidenceThresholdSlider onThresholdChange={handleConfidenceThresholdChange} />
            </div>
          </div>

          {/* KPI Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <HealthScoreDistribution />
            <DiseaseRiskGauge />
            <MortalityTrends />
          </div>

          {/* Main Analytics Area */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
            <div className="xl:col-span-2">
              <ActivityHealthChart />
            </div>
            <div>
              <DiseaseClassification />
            </div>
          </div>

          {/* Correlation and Forecasting */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
            <CorrelationHeatmap />
            <PredictiveForecasting />
          </div>

          {/* Model Status and Alerts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-card rounded-lg border border-border p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon name="Cpu" size={18} className="text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Model Status</h3>
                  <p className="text-sm text-muted-foreground">AI model performance and training status</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-success/10 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Icon name="CheckCircle" size={16} className="text-success" />
                    <div>
                      <p className="font-medium text-foreground">Health Prediction Model</p>
                      <p className="text-xs text-muted-foreground">LSTM Neural Network</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-success">Active</p>
                    <p className="text-xs text-muted-foreground">94.2% accuracy</p>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-success/10 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Icon name="CheckCircle" size={16} className="text-success" />
                    <div>
                      <p className="font-medium text-foreground">Disease Classification</p>
                      <p className="text-xs text-muted-foreground">CNN Image Recognition</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-success">Active</p>
                    <p className="text-xs text-muted-foreground">91.8% accuracy</p>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-warning/10 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Icon name="Clock" size={16} className="text-warning" />
                    <div>
                      <p className="font-medium text-foreground">Behavioral Analysis</p>
                      <p className="text-xs text-muted-foreground">Activity Pattern Recognition</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-warning">Training</p>
                    <p className="text-xs text-muted-foreground">ETA: 6 hours</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-lg border border-border p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-warning/10 rounded-lg flex items-center justify-center">
                  <Icon name="AlertTriangle" size={18} className="text-warning" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Active Alerts</h3>
                  <p className="text-sm text-muted-foreground">Health monitoring alerts and recommendations</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-start space-x-3 p-3 bg-error/10 rounded-lg">
                  <Icon name="AlertCircle" size={16} className="text-error mt-0.5" />
                  <div className="flex-1">
                    <p className="font-medium text-foreground text-sm">Critical Health Alert</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Pond 2: Bacterial gill disease detected with 94.2% confidence. Immediate treatment recommended.
                    </p>
                    <p className="text-xs text-error mt-1">2 hours ago</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-3 bg-warning/10 rounded-lg">
                  <Icon name="AlertTriangle" size={16} className="text-warning mt-0.5" />
                  <div className="flex-1">
                    <p className="font-medium text-foreground text-sm">Mortality Rate Warning</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Pond 1: Mortality rate increased by 37% in the last 24 hours. Monitor closely.
                    </p>
                    <p className="text-xs text-warning mt-1">4 hours ago</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-3 bg-primary/10 rounded-lg">
                  <Icon name="Info" size={16} className="text-primary mt-0.5" />
                  <div className="flex-1">
                    <p className="font-medium text-foreground text-sm">Model Retraining</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Health prediction model will retrain in 18 hours with new data.
                    </p>
                    <p className="text-xs text-primary mt-1">6 hours ago</p>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-border">
                <Button
                  variant="outline"
                  size="sm"
                  fullWidth
                  iconName="Bell"
                  iconPosition="left"
                >
                  View All Alerts
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default FishHealthAnalytics;