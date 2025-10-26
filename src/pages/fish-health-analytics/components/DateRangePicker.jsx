import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DateRangePicker = ({ onDateRangeChange }) => {
  const [selectedRange, setSelectedRange] = useState('24h');
  const [showCustomPicker, setShowCustomPicker] = useState(false);
  const [customStartDate, setCustomStartDate] = useState('');
  const [customEndDate, setCustomEndDate] = useState('');

  const presetRanges = [
    { value: '24h', label: '24 Hours', days: 1 },
    { value: '7d', label: '7 Days', days: 7 },
    { value: '30d', label: '30 Days', days: 30 },
    { value: '90d', label: '90 Days', days: 90 },
    { value: 'custom', label: 'Custom', days: null }
  ];

  const handleRangeSelect = (range) => {
    setSelectedRange(range?.value);
    setShowCustomPicker(range?.value === 'custom');
    
    if (range?.value !== 'custom') {
      const endDate = new Date();
      const startDate = new Date();
      startDate?.setDate(endDate?.getDate() - range?.days);
      
      onDateRangeChange?.({
        start: startDate,
        end: endDate,
        preset: range?.value
      });
    }
  };

  const handleCustomDateApply = () => {
    if (customStartDate && customEndDate) {
      onDateRangeChange?.({
        start: new Date(customStartDate),
        end: new Date(customEndDate),
        preset: 'custom'
      });
      setShowCustomPicker(false);
    }
  };

  const formatDateForInput = (date) => {
    return date?.toISOString()?.split('T')?.[0];
  };

  const getCurrentDateRange = () => {
    const range = presetRanges?.find(r => r?.value === selectedRange);
    if (range && range?.value !== 'custom') {
      const endDate = new Date();
      const startDate = new Date();
      startDate?.setDate(endDate?.getDate() - range?.days);
      return `${startDate?.toLocaleDateString()} - ${endDate?.toLocaleDateString()}`;
    } else if (customStartDate && customEndDate) {
      return `${new Date(customStartDate)?.toLocaleDateString()} - ${new Date(customEndDate)?.toLocaleDateString()}`;
    }
    return 'Select range';
  };

  return (
    <div className="relative">
      <div className="flex items-center space-x-2">
        <Icon name="Calendar" size={16} className="text-muted-foreground" />
        <div className="flex items-center space-x-1">
          {presetRanges?.map((range) => (
            <Button
              key={range?.value}
              variant={selectedRange === range?.value ? "default" : "ghost"}
              size="sm"
              onClick={() => handleRangeSelect(range)}
              className="text-xs"
            >
              {range?.label}
            </Button>
          ))}
        </div>
      </div>
      <div className="mt-2 text-xs text-muted-foreground">
        {getCurrentDateRange()}
      </div>
      {showCustomPicker && (
        <div className="absolute top-full left-0 mt-2 bg-card border border-border rounded-lg shadow-lg p-4 z-50 min-w-80">
          <h4 className="font-medium text-foreground mb-3">Custom Date Range</h4>
          
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div>
              <label className="block text-xs text-muted-foreground mb-1">Start Date</label>
              <input
                type="date"
                value={customStartDate}
                onChange={(e) => setCustomStartDate(e?.target?.value)}
                className="w-full px-3 py-2 text-sm border border-border rounded-md bg-background text-foreground"
                max={formatDateForInput(new Date())}
              />
            </div>
            <div>
              <label className="block text-xs text-muted-foreground mb-1">End Date</label>
              <input
                type="date"
                value={customEndDate}
                onChange={(e) => setCustomEndDate(e?.target?.value)}
                className="w-full px-3 py-2 text-sm border border-border rounded-md bg-background text-foreground"
                min={customStartDate}
                max={formatDateForInput(new Date())}
              />
            </div>
          </div>

          <div className="flex items-center justify-end space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowCustomPicker(false)}
            >
              Cancel
            </Button>
            <Button
              variant="default"
              size="sm"
              onClick={handleCustomDateApply}
              disabled={!customStartDate || !customEndDate}
            >
              Apply
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DateRangePicker;