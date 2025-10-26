import React from 'react';
import Icon from '../../../components/AppIcon';

const DiseaseRiskGauge = () => {
  const riskLevel = 23; // Current risk percentage
  const riskStatus = riskLevel < 20 ? 'Low' : riskLevel < 50 ? 'Medium' : 'High';
  const riskColor = riskLevel < 20 ? '#059669' : riskLevel < 50 ? '#F59E0B' : '#DC2626';

  const circumference = 2 * Math.PI * 45;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (riskLevel / 100) * circumference;

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-warning/10 rounded-lg flex items-center justify-center">
            <Icon name="AlertTriangle" size={18} className="text-warning" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Disease Risk</h3>
            <p className="text-sm text-muted-foreground">AI prediction confidence</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center">
        <div className="relative w-32 h-32 mb-4">
          <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
            {/* Background circle */}
            <circle
              cx="50"
              cy="50"
              r="45"
              stroke="#E2E8F0"
              strokeWidth="8"
              fill="transparent"
            />
            {/* Progress circle */}
            <circle
              cx="50"
              cy="50"
              r="45"
              stroke={riskColor}
              strokeWidth="8"
              fill="transparent"
              strokeDasharray={strokeDasharray}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold text-foreground">{riskLevel}%</span>
            <span className="text-xs text-muted-foreground">Risk Level</span>
          </div>
        </div>

        <div className="text-center">
          <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium`}
               style={{ 
                 backgroundColor: `${riskColor}15`, 
                 color: riskColor 
               }}>
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: riskColor }} />
            <span>{riskStatus} Risk</span>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            Based on water quality and behavioral patterns
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Model Accuracy</span>
          <span className="font-medium text-foreground">94.2%</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Last Updated</span>
          <span className="font-medium text-foreground">5 min ago</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Confidence Score</span>
          <span className="font-medium text-foreground">87.5%</span>
        </div>
      </div>
    </div>
  );
};

export default DiseaseRiskGauge;