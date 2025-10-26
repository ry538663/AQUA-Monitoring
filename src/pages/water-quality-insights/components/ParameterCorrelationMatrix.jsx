import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const ParameterCorrelationMatrix = () => {
  const [selectedCell, setSelectedCell] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  const parameters = ['Temperature', 'pH', 'Dissolved O₂', 'Ammonia', 'Turbidity', 'Nitrate'];
  
  const correlationData = [
    [1.00, 0.23, -0.45, 0.67, 0.12, 0.34],
    [0.23, 1.00, 0.56, -0.78, -0.23, -0.45],
    [-0.45, 0.56, 1.00, -0.89, -0.67, -0.23],
    [0.67, -0.78, -0.89, 1.00, 0.45, 0.56],
    [0.12, -0.23, -0.67, 0.45, 1.00, 0.78],
    [0.34, -0.45, -0.23, 0.56, 0.78, 1.00]
  ];

  const scatterPlotData = {
    'Temperature-pH': [
      { x: 22.5, y: 7.1 }, { x: 23.2, y: 7.3 }, { x: 24.1, y: 7.2 }, { x: 24.8, y: 7.4 },
      { x: 25.3, y: 7.5 }, { x: 26.1, y: 7.6 }, { x: 26.8, y: 7.4 }, { x: 27.2, y: 7.3 },
      { x: 27.9, y: 7.2 }, { x: 28.5, y: 7.1 }, { x: 29.1, y: 6.9 }, { x: 29.8, y: 6.8 }
    ],
    'pH-Dissolved O₂': [
      { x: 6.8, y: 5.2 }, { x: 7.0, y: 5.8 }, { x: 7.2, y: 6.4 }, { x: 7.4, y: 7.1 },
      { x: 7.6, y: 7.8 }, { x: 7.8, y: 8.2 }, { x: 8.0, y: 8.5 }, { x: 8.2, y: 8.1 },
      { x: 8.4, y: 7.6 }, { x: 8.6, y: 7.0 }, { x: 8.8, y: 6.3 }, { x: 9.0, y: 5.8 }
    ]
  };

  const getCorrelationColor = (value) => {
    const absValue = Math.abs(value);
    if (absValue >= 0.8) return value > 0 ? 'bg-success' : 'bg-error';
    if (absValue >= 0.6) return value > 0 ? 'bg-success/70' : 'bg-error/70';
    if (absValue >= 0.4) return value > 0 ? 'bg-accent' : 'bg-warning';
    if (absValue >= 0.2) return value > 0 ? 'bg-accent/50' : 'bg-warning/50';
    return 'bg-muted/30';
  };

  const getCorrelationIntensity = (value) => {
    return Math.abs(value);
  };

  const handleCellClick = (row, col) => {
    if (row !== col) {
      setSelectedCell({ row, col, value: correlationData?.[row]?.[col] });
      setShowDetailModal(true);
    }
  };

  const getCorrelationStrength = (value) => {
    const abs = Math.abs(value);
    if (abs >= 0.8) return 'Very Strong';
    if (abs >= 0.6) return 'Strong';
    if (abs >= 0.4) return 'Moderate';
    if (abs >= 0.2) return 'Weak';
    return 'Very Weak';
  };

  const getCorrelationDirection = (value) => {
    return value > 0 ? 'Positive' : 'Negative';
  };

  return (
    <>
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">Parameter Correlation Matrix</h3>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-xs">
              <div className="w-3 h-3 bg-success rounded"></div>
              <span className="text-muted-foreground">Positive</span>
            </div>
            <div className="flex items-center space-x-2 text-xs">
              <div className="w-3 h-3 bg-error rounded"></div>
              <span className="text-muted-foreground">Negative</span>
            </div>
            <Icon name="Info" size={16} className="text-muted-foreground" />
          </div>
        </div>

        {/* Correlation Matrix */}
        <div className="overflow-x-auto">
          <div className="min-w-full">
            {/* Header Row */}
            <div className="grid grid-cols-7 gap-1 mb-1">
              <div className="p-2"></div>
              {parameters?.map((param, index) => (
                <div key={index} className="p-2 text-xs font-medium text-center text-muted-foreground">
                  {param}
                </div>
              ))}
            </div>

            {/* Matrix Rows */}
            {parameters?.map((rowParam, rowIndex) => (
              <div key={rowIndex} className="grid grid-cols-7 gap-1 mb-1">
                <div className="p-2 text-xs font-medium text-right text-muted-foreground">
                  {rowParam}
                </div>
                {correlationData?.[rowIndex]?.map((value, colIndex) => (
                  <div
                    key={colIndex}
                    className={`
                      p-2 text-xs font-medium text-center rounded cursor-pointer
                      transition-all duration-200 hover:scale-105 hover:shadow-sm
                      ${getCorrelationColor(value)}
                      ${rowIndex === colIndex ? 'text-foreground' : 'text-white'}
                    `}
                    style={{
                      opacity: rowIndex === colIndex ? 1 : 0.7 + (getCorrelationIntensity(value) * 0.3)
                    }}
                    onClick={() => handleCellClick(rowIndex, colIndex)}
                  >
                    {value?.toFixed(2)}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="mt-6 pt-4 border-t border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <span className="text-sm text-muted-foreground">Correlation Strength:</span>
              <div className="flex items-center space-x-2">
                <span className="text-xs text-muted-foreground">-1.0</span>
                <div className="w-20 h-2 bg-gradient-to-r from-error via-muted to-success rounded-full"></div>
                <span className="text-xs text-muted-foreground">+1.0</span>
              </div>
            </div>
            <div className="text-xs text-muted-foreground">
              Click cells for detailed analysis
            </div>
          </div>
        </div>

        {/* Key Insights */}
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-3 bg-success/10 rounded-md border border-success/20">
            <div className="flex items-center space-x-2 mb-1">
              <Icon name="TrendingUp" size={14} className="text-success" />
              <span className="text-sm font-medium text-success">Strongest Positive</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Turbidity & Nitrate (0.78) - Higher turbidity correlates with increased nitrate levels
            </p>
          </div>
          <div className="p-3 bg-error/10 rounded-md border border-error/20">
            <div className="flex items-center space-x-2 mb-1">
              <Icon name="TrendingDown" size={14} className="text-error" />
              <span className="text-sm font-medium text-error">Strongest Negative</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Dissolved O₂ & Ammonia (-0.89) - Higher oxygen levels reduce ammonia concentration
            </p>
          </div>
        </div>
      </div>
      {/* Detail Modal */}
      {showDetailModal && selectedCell && (
        <div className="fixed inset-0 z-200 flex items-center justify-center">
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-glass"
            onClick={() => setShowDetailModal(false)}
          />
          <div className="relative bg-card rounded-lg shadow-xl p-6 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-foreground">
                {parameters?.[selectedCell?.row]} vs {parameters?.[selectedCell?.col]}
              </h3>
              <button
                onClick={() => setShowDetailModal(false)}
                className="p-2 hover:bg-muted/50 rounded-md transition-colors"
              >
                <Icon name="X" size={16} />
              </button>
            </div>

            {/* Correlation Statistics */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-4 bg-muted/30 rounded-md">
                <div className="text-2xl font-bold text-foreground mb-1">
                  {selectedCell?.value?.toFixed(3)}
                </div>
                <div className="text-sm text-muted-foreground">Correlation Coefficient</div>
              </div>
              <div className="p-4 bg-muted/30 rounded-md">
                <div className="text-lg font-semibold text-foreground mb-1">
                  {getCorrelationStrength(selectedCell?.value)}
                </div>
                <div className="text-sm text-muted-foreground">
                  {getCorrelationDirection(selectedCell?.value)} Correlation
                </div>
              </div>
            </div>

            {/* Scatter Plot Simulation */}
            <div className="mb-6">
              <h4 className="text-md font-semibold text-foreground mb-3">Relationship Visualization</h4>
              <div className="bg-muted/20 rounded-md p-4 h-64 flex items-center justify-center">
                <div className="text-center">
                  <Icon name="BarChart3" size={48} className="text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">
                    Interactive scatter plot would display here
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Showing {parameters?.[selectedCell?.row]} vs {parameters?.[selectedCell?.col]} relationship
                  </p>
                </div>
              </div>
            </div>

            {/* Insights */}
            <div className="space-y-3">
              <h4 className="text-md font-semibold text-foreground">Key Insights</h4>
              <div className="p-3 bg-accent/10 rounded-md border border-accent/20">
                <p className="text-sm text-foreground">
                  {selectedCell?.value > 0 
                    ? `As ${parameters?.[selectedCell?.row]} increases, ${parameters?.[selectedCell?.col]} tends to increase as well.`
                    : `As ${parameters?.[selectedCell?.row]} increases, ${parameters?.[selectedCell?.col]} tends to decrease.`
                  }
                </p>
              </div>
              <div className="p-3 bg-muted/30 rounded-md">
                <p className="text-xs text-muted-foreground">
                  This {getCorrelationStrength(selectedCell?.value)?.toLowerCase()} correlation suggests 
                  {Math.abs(selectedCell?.value) > 0.6 
                    ? ' a significant relationship that should be monitored closely for water quality management.'
                    : ' a moderate relationship that may be influenced by other environmental factors.'
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ParameterCorrelationMatrix;