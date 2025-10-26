import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import WaterQualityScore from './components/WaterQualityScore';
import ComplianceStatus from './components/ComplianceStatus';
import ParameterCorrelationMatrix from './components/ParameterCorrelationMatrix';
import ParameterTrendingCharts from './components/ParameterTrendingCharts';
import AnomalyDetectionTimeline from './components/AnomalyDetectionTimeline';
import DataValidationIndicators from './components/DataValidationIndicators';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';

const WaterQualityInsights = () => {
  const [selectedStandard, setSelectedStandard] = useState('epa');
  const [environmentalCondition, setEnvironmentalCondition] = useState('normal');
  const [showReportModal, setShowReportModal] = useState(false);

  const complianceStandards = [
    { value: 'epa', label: 'EPA Water Quality Standards' },
    { value: 'iso14001', label: 'ISO 14001 Environmental' },
    { value: 'local', label: 'Local Aquaculture Regulations' },
    { value: 'haccp', label: 'HACCP Food Safety' },
    { value: 'international', label: 'International Standards' }
  ];

  const environmentalConditions = [
    { value: 'normal', label: 'Normal Conditions' },
    { value: 'storm', label: 'Storm Weather' },
    { value: 'heatwave', label: 'Heat Wave' },
    { value: 'cold', label: 'Cold Front' },
    { value: 'drought', label: 'Drought Conditions' }
  ];

  const parameterComparisons = [
    { value: 'temperature-ph', label: 'Temperature vs pH' },
    { value: 'oxygen-ammonia', label: 'Oxygen vs Ammonia' },
    { value: 'turbidity-nitrate', label: 'Turbidity vs Nitrate' },
    { value: 'all-parameters', label: 'All Parameters' }
  ];

  const handleGenerateReport = () => {
    setShowReportModal(true);
    // Simulate PDF generation
    setTimeout(() => {
      setShowReportModal(false);
      // In a real app, this would trigger PDF download
      console.log('PDF report generated');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Water Quality Insights</h1>
                <p className="text-muted-foreground">
                  Environmental monitoring and regulatory compliance tracking for quality control and compliance management
                </p>
              </div>
              
              {/* Control Panel */}
              <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
                <Select
                  options={complianceStandards}
                  value={selectedStandard}
                  onChange={setSelectedStandard}
                  placeholder="Select compliance standard"
                  className="w-full sm:w-64"
                />
                <Select
                  options={environmentalConditions}
                  value={environmentalCondition}
                  onChange={setEnvironmentalCondition}
                  placeholder="Environmental condition"
                  className="w-full sm:w-48"
                />
                <Button
                  variant="outline"
                  onClick={handleGenerateReport}
                  iconName="FileText"
                  iconPosition="left"
                  className="whitespace-nowrap"
                >
                  Generate Report
                </Button>
              </div>
            </div>
          </div>

          {/* Main Dashboard Grid */}
          <div className="grid grid-cols-12 gap-6">
            {/* Left Column - Main Content (9 cols) */}
            <div className="col-span-12 lg:col-span-9 space-y-6">
              {/* Water Quality Score and Correlation Matrix */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                <WaterQualityScore />
                <div className="xl:col-span-1">
                  <ParameterCorrelationMatrix />
                </div>
              </div>

              {/* Parameter Trending Charts */}
              <ParameterTrendingCharts />

              {/* Anomaly Detection Timeline */}
              <AnomalyDetectionTimeline />

              {/* Data Validation Indicators */}
              <DataValidationIndicators />
            </div>

            {/* Right Sidebar - Compliance Panel (3 cols) */}
            <div className="col-span-12 lg:col-span-3">
              <div className="sticky top-24">
                <ComplianceStatus />
              </div>
            </div>
          </div>

          {/* Environmental Impact Assessment */}
          <div className="mt-8 bg-card rounded-lg border border-border p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-foreground">Environmental Impact Assessment</h3>
              <Icon name="Leaf" size={20} className="text-success" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-4 bg-success/10 rounded-lg border border-success/20">
                <div className="flex items-center space-x-3 mb-3">
                  <Icon name="Droplets" size={24} className="text-success" />
                  <div>
                    <div className="text-lg font-semibold text-success">Low Impact</div>
                    <div className="text-sm text-muted-foreground">Water Discharge</div>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  Current discharge parameters are within acceptable environmental limits with minimal ecosystem impact.
                </p>
              </div>

              <div className="p-4 bg-accent/10 rounded-lg border border-accent/20">
                <div className="flex items-center space-x-3 mb-3">
                  <Icon name="Fish" size={24} className="text-accent" />
                  <div>
                    <div className="text-lg font-semibold text-accent">Moderate</div>
                    <div className="text-sm text-muted-foreground">Biodiversity</div>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  Local biodiversity shows stable patterns with seasonal variations within normal ranges.
                </p>
              </div>

              <div className="p-4 bg-success/10 rounded-lg border border-success/20">
                <div className="flex items-center space-x-3 mb-3">
                  <Icon name="Recycle" size={24} className="text-success" />
                  <div>
                    <div className="text-lg font-semibold text-success">Excellent</div>
                    <div className="text-sm text-muted-foreground">Sustainability</div>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  Resource utilization and waste management practices exceed industry sustainability benchmarks.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Report Generation Modal */}
      {showReportModal && (
        <div className="fixed inset-0 z-200 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-glass" />
          <div className="relative bg-card rounded-lg shadow-xl p-6 w-full max-w-md mx-4">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="FileText" size={32} className="text-primary animate-pulse-subtle" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Generating Report</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Creating comprehensive water quality insights report...
              </p>
              <div className="w-full bg-muted/50 rounded-full h-2">
                <div className="bg-primary h-2 rounded-full animate-pulse" style={{ width: '70%' }} />
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Including compliance status, parameter analysis, and recommendations
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WaterQualityInsights;