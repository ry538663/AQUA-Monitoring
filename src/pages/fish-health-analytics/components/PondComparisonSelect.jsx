import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';

const PondComparisonSelect = ({ onSelectionChange }) => {
  const [selectedPonds, setSelectedPonds] = useState(['pond-1']);
  const [isOpen, setIsOpen] = useState(false);

  const ponds = [
    { 
      id: 'pond-1', 
      name: 'Pond 1 - Main Production', 
      status: 'active', 
      fishCount: 2847,
      healthScore: 87
    },
    { 
      id: 'pond-2', 
      name: 'Pond 2 - Nursery', 
      status: 'active', 
      fishCount: 1523,
      healthScore: 92
    },
    { 
      id: 'pond-3', 
      name: 'Pond 3 - Breeding', 
      status: 'maintenance', 
      fishCount: 892,
      healthScore: 78
    },
    { 
      id: 'pond-4', 
      name: 'Pond 4 - Quarantine', 
      status: 'active', 
      fishCount: 234,
      healthScore: 65
    },
    { 
      id: 'pond-5', 
      name: 'Pond 5 - Research', 
      status: 'active', 
      fishCount: 156,
      healthScore: 94
    }
  ];

  const handlePondToggle = (pondId) => {
    const newSelection = selectedPonds?.includes(pondId)
      ? selectedPonds?.filter(id => id !== pondId)
      : [...selectedPonds, pondId];
    
    setSelectedPonds(newSelection);
    onSelectionChange?.(newSelection);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-success bg-success/10';
      case 'maintenance': return 'text-warning bg-warning/10';
      case 'inactive': return 'text-error bg-error/10';
      default: return 'text-muted-foreground bg-muted/10';
    }
  };

  const getHealthScoreColor = (score) => {
    if (score >= 90) return 'text-success';
    if (score >= 75) return 'text-warning';
    return 'text-error';
  };

  const getSelectedPondsText = () => {
    if (selectedPonds?.length === 0) return 'No ponds selected';
    if (selectedPonds?.length === 1) {
      const pond = ponds?.find(p => p?.id === selectedPonds?.[0]);
      return pond?.name || 'Unknown pond';
    }
    return `${selectedPonds?.length} ponds selected`;
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-64 px-3 py-2 text-sm border border-border rounded-md bg-background text-foreground hover:bg-muted/50 transition-colors"
      >
        <div className="flex items-center space-x-2">
          <Icon name="Layers" size={16} className="text-muted-foreground" />
          <span className="truncate">{getSelectedPondsText()}</span>
        </div>
        <Icon 
          name="ChevronDown" 
          size={16} 
          className={`text-muted-foreground transition-transform ${isOpen ? 'rotate-180' : ''}`} 
        />
      </button>
      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute top-full left-0 mt-1 w-80 bg-card border border-border rounded-lg shadow-lg z-50 max-h-80 overflow-y-auto">
            <div className="p-3 border-b border-border">
              <h4 className="font-medium text-foreground">Select Ponds for Comparison</h4>
              <p className="text-xs text-muted-foreground mt-1">
                Choose multiple ponds to compare health analytics
              </p>
            </div>

            <div className="p-2">
              {ponds?.map((pond) => (
                <div
                  key={pond?.id}
                  className="flex items-center space-x-3 p-3 rounded-md hover:bg-muted/30 transition-colors"
                >
                  <Checkbox
                    checked={selectedPonds?.includes(pond?.id)}
                    onChange={() => handlePondToggle(pond?.id)}
                  />
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h5 className="font-medium text-foreground text-sm truncate">
                        {pond?.name}
                      </h5>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(pond?.status)}`}>
                        {pond?.status}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{pond?.fishCount?.toLocaleString()} fish</span>
                      <span className={`font-medium ${getHealthScoreColor(pond?.healthScore)}`}>
                        Health: {pond?.healthScore}%
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 border-t border-border bg-muted/20">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">
                  {selectedPonds?.length} of {ponds?.length} selected
                </span>
                <button
                  onClick={() => {
                    setSelectedPonds([]);
                    onSelectionChange?.([]);
                  }}
                  className="text-primary hover:text-primary/80 transition-colors"
                >
                  Clear all
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default PondComparisonSelect;