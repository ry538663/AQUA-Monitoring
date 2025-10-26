import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const CorrelationHeatmap = () => {
  const [selectedCell, setSelectedCell] = useState(null);

  const parameters = ['Temperature', 'pH', 'Dissolved O2', 'Ammonia', 'Turbidity', 'Health Score'];
  
  const correlationMatrix = [
    [1.00, 0.23, 0.45, -0.67, -0.34, 0.78],
    [0.23, 1.00, 0.12, -0.45, 0.23, 0.34],
    [0.45, 0.12, 1.00, -0.78, -0.56, 0.89],
    [-0.67, -0.45, -0.78, 1.00, 0.67, -0.92],
    [-0.34, 0.23, -0.56, 0.67, 1.00, -0.45],
    [0.78, 0.34, 0.89, -0.92, -0.45, 1.00]
  ];

  const getCorrelationColor = (value) => {
    const absValue = Math.abs(value);
    if (absValue >= 0.8) return value > 0 ? 'bg-success' : 'bg-error';
    if (absValue >= 0.6) return value > 0 ? 'bg-success/70' : 'bg-error/70';
    if (absValue >= 0.4) return value > 0 ? 'bg-success/50' : 'bg-error/50';
    if (absValue >= 0.2) return value > 0 ? 'bg-success/30' : 'bg-error/30';
    return 'bg-muted/30';
  };

  const getTextColor = (value) => {
    const absValue = Math.abs(value);
    return absValue >= 0.5 ? 'text-white' : 'text-foreground';
  };

  const handleCellClick = (row, col, value) => {
    setSelectedCell({ row, col, value, param1: parameters?.[row], param2: parameters?.[col] });
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
            <Icon name="Grid3X3" size={18} className="text-accent" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Parameter Correlation Heatmap</h3>
            <p className="text-sm text-muted-foreground">Water quality vs health indicator relationships</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 text-xs">
            <div className="w-3 h-3 bg-error rounded" />
            <span className="text-muted-foreground">Negative</span>
          </div>
          <div className="flex items-center space-x-2 text-xs">
            <div className="w-3 h-3 bg-muted/30 rounded" />
            <span className="text-muted-foreground">Neutral</span>
          </div>
          <div className="flex items-center space-x-2 text-xs">
            <div className="w-3 h-3 bg-success rounded" />
            <span className="text-muted-foreground">Positive</span>
          </div>
        </div>
      </div>
      <div className="overflow-x-auto">
        <div className="min-w-full">
          {/* Header row */}
          <div className="grid grid-cols-7 gap-1 mb-1">
            <div className="h-12" /> {/* Empty corner */}
            {parameters?.map((param, index) => (
              <div key={index} className="h-12 flex items-center justify-center text-xs font-medium text-muted-foreground transform -rotate-45">
                {param}
              </div>
            ))}
          </div>

          {/* Data rows */}
          {correlationMatrix?.map((row, rowIndex) => (
            <div key={rowIndex} className="grid grid-cols-7 gap-1 mb-1">
              <div className="h-12 flex items-center justify-end pr-2 text-xs font-medium text-muted-foreground">
                {parameters?.[rowIndex]}
              </div>
              {row?.map((value, colIndex) => (
                <div
                  key={colIndex}
                  className={`
                    h-12 flex items-center justify-center text-xs font-medium rounded cursor-pointer
                    transition-all duration-200 hover:scale-105 hover:shadow-md
                    ${getCorrelationColor(value)} ${getTextColor(value)}
                    ${selectedCell?.row === rowIndex && selectedCell?.col === colIndex ? 'ring-2 ring-primary' : ''}
                  `}
                  onClick={() => handleCellClick(rowIndex, colIndex, value)}
                >
                  {value?.toFixed(2)}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      {selectedCell && (
        <div className="mt-6 p-4 bg-muted/30 rounded-lg">
          <h4 className="font-medium text-foreground mb-2">Correlation Details</h4>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Parameters:</span>
              <p className="font-medium text-foreground">{selectedCell?.param1} vs {selectedCell?.param2}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Correlation:</span>
              <p className="font-medium text-foreground">{selectedCell?.value?.toFixed(3)}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Strength:</span>
              <p className="font-medium text-foreground">
                {Math.abs(selectedCell?.value) >= 0.8 ? 'Very Strong' :
                 Math.abs(selectedCell?.value) >= 0.6 ? 'Strong' :
                 Math.abs(selectedCell?.value) >= 0.4 ? 'Moderate' :
                 Math.abs(selectedCell?.value) >= 0.2 ? 'Weak' : 'Very Weak'}
              </p>
            </div>
            <div>
              <span className="text-muted-foreground">Direction:</span>
              <p className="font-medium text-foreground">
                {selectedCell?.value > 0 ? 'Positive' : selectedCell?.value < 0 ? 'Negative' : 'None'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CorrelationHeatmap;