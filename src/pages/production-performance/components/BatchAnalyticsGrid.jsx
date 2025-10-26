import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const BatchAnalyticsGrid = ({ data }) => {
  const [sortField, setSortField] = useState('batchId');
  const [sortDirection, setSortDirection] = useState('asc');
  const [filterText, setFilterText] = useState('');
  const [selectedBatches, setSelectedBatches] = useState([]);

  const batchData = [
    {
      batchId: 'B2024-001',
      pond: 'Pond 1',
      species: 'Atlantic Salmon',
      startDate: '2024-01-15',
      currentAge: 245,
      stockingDensity: 15.2,
      currentWeight: 2.8,
      mortalityRate: 2.1,
      fcr: 1.2,
      projectedHarvest: '2024-11-15',
      estimatedYield: 4200,
      status: 'active',
      healthScore: 94.2
    },
    {
      batchId: 'B2024-002',
      pond: 'Pond 2',
      species: 'Rainbow Trout',
      startDate: '2024-02-01',
      currentAge: 228,
      stockingDensity: 18.5,
      currentWeight: 1.9,
      mortalityRate: 6.8,
      fcr: 1.6,
      projectedHarvest: '2024-12-01',
      estimatedYield: 3600,
      status: 'warning',
      healthScore: 78.3
    },
    {
      batchId: 'B2024-003',
      pond: 'Pond 3',
      species: 'Atlantic Salmon',
      startDate: '2024-01-20',
      currentAge: 240,
      stockingDensity: 16.8,
      currentWeight: 2.6,
      mortalityRate: 3.2,
      fcr: 1.3,
      projectedHarvest: '2024-11-20',
      estimatedYield: 4000,
      status: 'active',
      healthScore: 89.7
    },
    {
      batchId: 'B2024-004',
      pond: 'Pond 4',
      species: 'Coho Salmon',
      startDate: '2024-03-10',
      currentAge: 200,
      stockingDensity: 14.2,
      currentWeight: 1.2,
      mortalityRate: 9.2,
      fcr: 1.8,
      projectedHarvest: '2025-01-10',
      estimatedYield: 3400,
      status: 'critical',
      healthScore: 72.5
    },
    {
      batchId: 'B2024-005',
      pond: 'Pond 5',
      species: 'Atlantic Salmon',
      startDate: '2024-02-15',
      currentAge: 214,
      stockingDensity: 17.1,
      currentWeight: 2.1,
      mortalityRate: 4.1,
      fcr: 1.4,
      projectedHarvest: '2024-12-15',
      estimatedYield: 3800,
      status: 'active',
      healthScore: 85.1
    }
  ];

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const filteredAndSortedData = batchData?.filter(batch => 
      batch?.batchId?.toLowerCase()?.includes(filterText?.toLowerCase()) ||
      batch?.pond?.toLowerCase()?.includes(filterText?.toLowerCase()) ||
      batch?.species?.toLowerCase()?.includes(filterText?.toLowerCase())
    )?.sort((a, b) => {
      let aVal = a?.[sortField];
      let bVal = b?.[sortField];
      
      if (typeof aVal === 'string') {
        aVal = aVal?.toLowerCase();
        bVal = bVal?.toLowerCase();
      }
      
      if (sortDirection === 'asc') {
        return aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
      } else {
        return aVal > bVal ? -1 : aVal < bVal ? 1 : 0;
      }
    });

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-success text-success-foreground';
      case 'warning': return 'bg-warning text-warning-foreground';
      case 'critical': return 'bg-error text-error-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getHealthScoreColor = (score) => {
    if (score >= 90) return 'text-success';
    if (score >= 80) return 'text-primary';
    if (score >= 70) return 'text-warning';
    return 'text-error';
  };

  const getSortIcon = (field) => {
    if (sortField !== field) return 'ArrowUpDown';
    return sortDirection === 'asc' ? 'ArrowUp' : 'ArrowDown';
  };

  const handleBatchSelect = (batchId) => {
    setSelectedBatches(prev => 
      prev?.includes(batchId) 
        ? prev?.filter(id => id !== batchId)
        : [...prev, batchId]
    );
  };

  const handleExportSelected = () => {
    const selectedData = batchData?.filter(batch => selectedBatches?.includes(batch?.batchId));
    console.log('Exporting selected batches:', selectedData);
    // Export functionality would be implemented here
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Batch Analytics</h3>
          <p className="text-sm text-muted-foreground">Detailed performance metrics by batch</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="w-64">
            <Input
              type="search"
              placeholder="Search batches..."
              value={filterText}
              onChange={(e) => setFilterText(e?.target?.value)}
            />
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleExportSelected}
            disabled={selectedBatches?.length === 0}
            iconName="Download"
          >
            Export ({selectedBatches?.length})
          </Button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4">
                <input
                  type="checkbox"
                  checked={selectedBatches?.length === batchData?.length}
                  onChange={(e) => {
                    if (e?.target?.checked) {
                      setSelectedBatches(batchData?.map(b => b?.batchId));
                    } else {
                      setSelectedBatches([]);
                    }
                  }}
                  className="rounded"
                />
              </th>
              {[
                { field: 'batchId', label: 'Batch ID' },
                { field: 'pond', label: 'Pond' },
                { field: 'species', label: 'Species' },
                { field: 'currentAge', label: 'Age (days)' },
                { field: 'currentWeight', label: 'Avg Weight (kg)' },
                { field: 'mortalityRate', label: 'Mortality (%)' },
                { field: 'fcr', label: 'FCR' },
                { field: 'estimatedYield', label: 'Est. Yield (kg)' },
                { field: 'healthScore', label: 'Health Score' },
                { field: 'status', label: 'Status' }
              ]?.map(({ field, label }) => (
                <th
                  key={field}
                  className="text-left py-3 px-4 cursor-pointer hover:bg-muted/30 transition-smooth"
                  onClick={() => handleSort(field)}
                >
                  <div className="flex items-center space-x-1">
                    <span className="text-sm font-medium text-muted-foreground">{label}</span>
                    <Icon name={getSortIcon(field)} size={14} className="text-muted-foreground" />
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredAndSortedData?.map((batch) => (
              <tr key={batch?.batchId} className="border-b border-border hover:bg-muted/20 transition-smooth">
                <td className="py-3 px-4">
                  <input
                    type="checkbox"
                    checked={selectedBatches?.includes(batch?.batchId)}
                    onChange={() => handleBatchSelect(batch?.batchId)}
                    className="rounded"
                  />
                </td>
                <td className="py-3 px-4">
                  <span className="font-medium text-foreground">{batch?.batchId}</span>
                </td>
                <td className="py-3 px-4">
                  <span className="text-sm text-foreground">{batch?.pond}</span>
                </td>
                <td className="py-3 px-4">
                  <span className="text-sm text-foreground">{batch?.species}</span>
                </td>
                <td className="py-3 px-4">
                  <span className="text-sm text-foreground">{batch?.currentAge}</span>
                </td>
                <td className="py-3 px-4">
                  <span className="text-sm text-foreground">{batch?.currentWeight}</span>
                </td>
                <td className="py-3 px-4">
                  <span className={`text-sm font-medium ${batch?.mortalityRate > 5 ? 'text-error' : 'text-foreground'}`}>
                    {batch?.mortalityRate}%
                  </span>
                </td>
                <td className="py-3 px-4">
                  <span className={`text-sm font-medium ${batch?.fcr > 1.5 ? 'text-warning' : 'text-foreground'}`}>
                    {batch?.fcr}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <span className="text-sm text-foreground">{batch?.estimatedYield?.toLocaleString()}</span>
                </td>
                <td className="py-3 px-4">
                  <span className={`text-sm font-medium ${getHealthScoreColor(batch?.healthScore)}`}>
                    {batch?.healthScore}%
                  </span>
                </td>
                <td className="py-3 px-4">
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(batch?.status)}`}>
                    {batch?.status?.charAt(0)?.toUpperCase() + batch?.status?.slice(1)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {filteredAndSortedData?.length === 0 && (
        <div className="text-center py-8">
          <Icon name="Search" size={48} className="text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No batches found matching your search criteria</p>
        </div>
      )}
    </div>
  );
};

export default BatchAnalyticsGrid;