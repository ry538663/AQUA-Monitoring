import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const ConfidenceThresholdSlider = ({ onThresholdChange }) => {
  const [threshold, setThreshold] = useState(75);
  const [isAdjusting, setIsAdjusting] = useState(false);

  const handleSliderChange = (e) => {
    const newThreshold = parseInt(e?.target?.value);
    setThreshold(newThreshold);
    onThresholdChange?.(newThreshold);
  };

  const getThresholdColor = () => {
    if (threshold >= 90) return 'text-success';
    if (threshold >= 70) return 'text-warning';
    return 'text-error';
  };

  const getThresholdLabel = () => {
    if (threshold >= 90) return 'Very High';
    if (threshold >= 80) return 'High';
    if (threshold >= 70) return 'Medium';
    if (threshold >= 60) return 'Low';
    return 'Very Low';
  };

  const presetValues = [50, 60, 70, 80, 90, 95];

  return (
    <div className="bg-card rounded-lg border border-border p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Icon name="Sliders" size={16} className="text-muted-foreground" />
          <span className="text-sm font-medium text-foreground">Model Confidence Threshold</span>
        </div>
        <div className="text-right">
          <div className={`text-lg font-bold ${getThresholdColor()}`}>
            {threshold}%
          </div>
          <div className="text-xs text-muted-foreground">
            {getThresholdLabel()}
          </div>
        </div>
      </div>
      <div className="relative mb-4">
        <input
          type="range"
          min="50"
          max="99"
          value={threshold}
          onChange={handleSliderChange}
          onMouseDown={() => setIsAdjusting(true)}
          onMouseUp={() => setIsAdjusting(false)}
          onTouchStart={() => setIsAdjusting(true)}
          onTouchEnd={() => setIsAdjusting(false)}
          className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
          style={{
            background: `linear-gradient(to right, #DC2626 0%, #F59E0B 40%, #059669 80%, #059669 100%)`
          }}
        />
        
        {/* Slider thumb styling */}
        <style jsx>{`
          .slider::-webkit-slider-thumb {
            appearance: none;
            height: 20px;
            width: 20px;
            border-radius: 50%;
            background: ${threshold >= 90 ? '#059669' : threshold >= 70 ? '#F59E0B' : '#DC2626'};
            border: 2px solid white;
            box-shadow: 0 2px 4px rgba(0,0,0,0.2);
            cursor: pointer;
            transition: all 0.2s ease;
          }
          
          .slider::-webkit-slider-thumb:hover {
            transform: scale(1.1);
          }
          
          .slider::-moz-range-thumb {
            height: 20px;
            width: 20px;
            border-radius: 50%;
            background: ${threshold >= 90 ? '#059669' : threshold >= 70 ? '#F59E0B' : '#DC2626'};
            border: 2px solid white;
            box-shadow: 0 2px 4px rgba(0,0,0,0.2);
            cursor: pointer;
            border: none;
          }
        `}</style>
      </div>
      <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
        <span>Less Strict</span>
        <span>More Strict</span>
      </div>
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs text-muted-foreground">Quick presets:</span>
        <div className="flex items-center space-x-1">
          {presetValues?.map((value) => (
            <button
              key={value}
              onClick={() => {
                setThreshold(value);
                onThresholdChange?.(value);
              }}
              className={`
                px-2 py-1 text-xs rounded transition-colors
                ${threshold === value 
                  ? 'bg-primary text-primary-foreground' 
                  : 'bg-muted text-muted-foreground hover:bg-muted/70'
                }
              `}
            >
              {value}%
            </button>
          ))}
        </div>
      </div>
      <div className="text-xs text-muted-foreground">
        <p>
          Predictions below this threshold will be flagged for manual review. 
          Higher values increase accuracy but may miss some cases.
        </p>
      </div>
      {isAdjusting && (
        <div className="mt-2 p-2 bg-primary/10 rounded text-xs text-primary">
          <Icon name="Info" size={12} className="inline mr-1" />
          Adjusting threshold will update all model predictions in real-time
        </div>
      )}
    </div>
  );
};

export default ConfidenceThresholdSlider;