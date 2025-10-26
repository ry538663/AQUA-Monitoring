import React from 'react';
import Icon from '../../../components/AppIcon';

const DiseaseClassification = () => {
  const diseaseResults = [
    {
      id: 1,
      disease: "Bacterial Gill Disease",
      confidence: 94.2,
      severity: "High",
      affected: 23,
      status: "Active",
      lastDetected: "2 hours ago"
    },
    {
      id: 2,
      disease: "Fin Rot",
      confidence: 87.5,
      severity: "Medium",
      affected: 12,
      status: "Monitoring",
      lastDetected: "6 hours ago"
    },
    {
      id: 3,
      disease: "Ich (White Spot)",
      confidence: 76.8,
      severity: "Low",
      affected: 5,
      status: "Resolved",
      lastDetected: "1 day ago"
    },
    {
      id: 4,
      disease: "Columnaris",
      confidence: 82.1,
      severity: "Medium",
      affected: 8,
      status: "Treatment",
      lastDetected: "4 hours ago"
    }
  ];

  const modelMetrics = {
    accuracy: 94.2,
    precision: 91.8,
    recall: 89.5,
    f1Score: 90.6,
    lastTrained: "2 days ago",
    datasetSize: "15,420 images"
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'High': return 'text-error bg-error/10';
      case 'Medium': return 'text-warning bg-warning/10';
      case 'Low': return 'text-success bg-success/10';
      default: return 'text-muted-foreground bg-muted/10';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return 'text-error bg-error/10';
      case 'Treatment': return 'text-warning bg-warning/10';
      case 'Monitoring': return 'text-primary bg-primary/10';
      case 'Resolved': return 'text-success bg-success/10';
      default: return 'text-muted-foreground bg-muted/10';
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-secondary/10 rounded-lg flex items-center justify-center">
            <Icon name="Brain" size={18} className="text-secondary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Disease Classification</h3>
            <p className="text-sm text-muted-foreground">CNN model detection results</p>
          </div>
        </div>
        <button className="flex items-center space-x-2 text-sm text-primary hover:text-primary/80 transition-colors">
          <Icon name="RefreshCw" size={14} />
          <span>Retrain Model</span>
        </button>
      </div>
      <div className="space-y-4 mb-6">
        {diseaseResults?.map((result) => (
          <div key={result?.id} className="border border-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <h4 className="font-medium text-foreground">{result?.disease}</h4>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(result?.severity)}`}>
                  {result?.severity}
                </span>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(result?.status)}`}>
                {result?.status}
              </span>
            </div>
            
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Confidence:</span>
                <div className="flex items-center space-x-2 mt-1">
                  <div className="flex-1 bg-muted rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all duration-500"
                      style={{ width: `${result?.confidence}%` }}
                    />
                  </div>
                  <span className="font-medium text-foreground">{result?.confidence}%</span>
                </div>
              </div>
              <div>
                <span className="text-muted-foreground">Affected Fish:</span>
                <p className="font-medium text-foreground mt-1">{result?.affected}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Last Detected:</span>
                <p className="font-medium text-foreground mt-1">{result?.lastDetected}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-border pt-4">
        <h4 className="font-medium text-foreground mb-4">Model Performance Metrics</h4>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Accuracy</span>
              <span className="font-medium text-foreground">{modelMetrics?.accuracy}%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Precision</span>
              <span className="font-medium text-foreground">{modelMetrics?.precision}%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Recall</span>
              <span className="font-medium text-foreground">{modelMetrics?.recall}%</span>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">F1-Score</span>
              <span className="font-medium text-foreground">{modelMetrics?.f1Score}%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Last Trained</span>
              <span className="font-medium text-foreground">{modelMetrics?.lastTrained}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Dataset Size</span>
              <span className="font-medium text-foreground">{modelMetrics?.datasetSize}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiseaseClassification;