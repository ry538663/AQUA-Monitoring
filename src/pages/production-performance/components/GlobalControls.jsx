import React from 'react';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const GlobalControls = ({ 
  selectedFarm, 
  onFarmChange, 
  reportingPeriod, 
  onPeriodChange, 
  benchmarkEnabled, 
  onBenchmarkToggle,
  onRefresh,
  lastUpdated 
}) => {
  const farmOptions = [
    { value: 'farm-1', label: 'Coastal Aquaculture Farm - Main Site' },
    { value: 'farm-2', label: 'Mountain Lake Fish Farm - North' },
    { value: 'farm-3', label: 'Pacific Salmon Ranch - West Coast' },
    { value: 'farm-4', label: 'Freshwater Trout Farm - Central' }
  ];

  const periodOptions = [
    { value: 'weekly', label: 'Weekly Report' },
    { value: 'monthly', label: 'Monthly Report' },
    { value: 'quarterly', label: 'Quarterly Report' },
    { value: 'yearly', label: 'Yearly Report' }
  ];

  const formatLastUpdated = (timestamp) => {
    const now = new Date();
    const updated = new Date(timestamp);
    const diffInMinutes = Math.floor((now - updated) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return updated?.toLocaleDateString();
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        {/* Left Section - Selectors */}
        <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
          <div className="w-full sm:w-64">
            <Select
              label="Farm Site"
              options={farmOptions}
              value={selectedFarm}
              onChange={onFarmChange}
              placeholder="Select farm site"
            />
          </div>
          
          <div className="w-full sm:w-48">
            <Select
              label="Reporting Period"
              options={periodOptions}
              value={reportingPeriod}
              onChange={onPeriodChange}
              placeholder="Select period"
            />
          </div>
        </div>

        {/* Right Section - Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
          {/* Benchmark Toggle */}
          <div className="flex items-center space-x-3">
            <label className="text-sm font-medium text-foreground">Industry Benchmark</label>
            <button
              onClick={onBenchmarkToggle}
              className={`
                relative inline-flex h-6 w-11 items-center rounded-full transition-colors
                ${benchmarkEnabled ? 'bg-primary' : 'bg-muted'}
              `}
            >
              <span
                className={`
                  inline-block h-4 w-4 transform rounded-full bg-white transition-transform
                  ${benchmarkEnabled ? 'translate-x-6' : 'translate-x-1'}
                `}
              />
            </button>
          </div>

          {/* Refresh Button */}
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={onRefresh}
              iconName="RefreshCw"
              iconPosition="left"
            >
              Refresh
            </Button>
            
            {/* Last Updated */}
            <div className="flex items-center space-x-2 text-xs text-muted-foreground">
              <Icon name="Clock" size={14} />
              <span>Updated {formatLastUpdated(lastUpdated)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-border">
        <div className="text-center">
          <p className="text-2xl font-bold text-primary">5</p>
          <p className="text-xs text-muted-foreground">Active Ponds</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-success">18,000</p>
          <p className="text-xs text-muted-foreground">Total Fish (kg)</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-warning">1.4</p>
          <p className="text-xs text-muted-foreground">Avg FCR</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-error">4.1%</p>
          <p className="text-xs text-muted-foreground">Avg Mortality</p>
        </div>
      </div>
    </div>
  );
};

export default GlobalControls;