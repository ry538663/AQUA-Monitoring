import React from 'react';
import Icon from '../../../components/AppIcon';

const ComplianceStatus = () => {
  const mockData = {
    overallCompliance: 94,
    standards: [
      {
        name: 'EPA Water Quality Standards',
        status: 'compliant',
        lastCheck: '2025-10-25',
        nextInspection: '2025-11-15',
        violations: 0
      },
      {
        name: 'ISO 14001 Environmental',
        status: 'compliant',
        lastCheck: '2025-10-20',
        nextInspection: '2025-12-01',
        violations: 0
      },
      {
        name: 'Local Aquaculture Regulations',
        status: 'warning',
        lastCheck: '2025-10-24',
        nextInspection: '2025-10-30',
        violations: 1
      },
      {
        name: 'HACCP Food Safety',
        status: 'compliant',
        lastCheck: '2025-10-22',
        nextInspection: '2025-11-22',
        violations: 0
      }
    ],
    checklist: [
      {
        item: 'Water quality monitoring logs',
        status: 'complete',
        dueDate: '2025-10-26'
      },
      {
        item: 'Equipment calibration records',
        status: 'complete',
        dueDate: '2025-10-25'
      },
      {
        item: 'Environmental impact assessment',
        status: 'pending',
        dueDate: '2025-10-28'
      },
      {
        item: 'Waste discharge documentation',
        status: 'complete',
        dueDate: '2025-10-24'
      },
      {
        item: 'Staff training certificates',
        status: 'overdue',
        dueDate: '2025-10-20'
      }
    ],
    upcomingInspections: [
      {
        inspector: 'Environmental Protection Agency',
        date: '2025-10-30',
        type: 'Routine Water Quality',
        status: 'scheduled'
      },
      {
        inspector: 'Local Health Department',
        date: '2025-11-05',
        type: 'Food Safety Audit',
        status: 'pending'
      },
      {
        inspector: 'ISO Certification Body',
        date: '2025-11-15',
        type: 'Annual Review',
        status: 'scheduled'
      }
    ]
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'compliant': case'complete': case'scheduled':
        return 'bg-success/10 text-success border-success/20';
      case 'warning': case'pending':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'non-compliant': case'overdue':
        return 'bg-error/10 text-error border-error/20';
      default:
        return 'bg-muted/10 text-muted-foreground border-border';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'compliant': case'complete': case'scheduled':
        return 'CheckCircle';
      case 'warning': case'pending':
        return 'AlertTriangle';
      case 'non-compliant': case'overdue':
        return 'XCircle';
      default:
        return 'Clock';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getDaysUntil = (dateString) => {
    const today = new Date();
    const targetDate = new Date(dateString);
    const diffTime = targetDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="space-y-6">
      {/* Overall Compliance Score */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Compliance Status</h3>
          <div className="flex items-center space-x-2">
            <Icon name="Shield" size={16} className="text-success" />
            <span className="text-lg font-bold text-success">{mockData?.overallCompliance}%</span>
          </div>
        </div>

        <div className="space-y-3">
          {mockData?.standards?.map((standard, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-md">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <Icon 
                    name={getStatusIcon(standard?.status)} 
                    size={16} 
                    className={standard?.status === 'compliant' ? 'text-success' : 'text-warning'}
                  />
                  <span className="text-sm font-medium text-foreground">{standard?.name}</span>
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Last check: {formatDate(standard?.lastCheck)}</span>
                  <span>Next: {formatDate(standard?.nextInspection)}</span>
                </div>
              </div>
              <div className={`px-2 py-1 rounded-full text-xs border ${getStatusColor(standard?.status)}`}>
                {standard?.status}
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Compliance Checklist */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h4 className="text-md font-semibold text-foreground mb-4">Compliance Checklist</h4>
        <div className="space-y-3">
          {mockData?.checklist?.map((item, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-md">
              <div className="flex items-center space-x-3">
                <Icon 
                  name={getStatusIcon(item?.status)} 
                  size={16} 
                  className={
                    item?.status === 'complete' ? 'text-success' :
                    item?.status === 'pending' ? 'text-warning' : 'text-error'
                  }
                />
                <div>
                  <span className="text-sm font-medium text-foreground">{item?.item}</span>
                  <div className="text-xs text-muted-foreground">
                    Due: {formatDate(item?.dueDate)}
                    {item?.status === 'overdue' && (
                      <span className="ml-2 text-error">
                        ({Math.abs(getDaysUntil(item?.dueDate))} days overdue)
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <div className={`px-2 py-1 rounded-full text-xs border ${getStatusColor(item?.status)}`}>
                {item?.status}
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Upcoming Inspections */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h4 className="text-md font-semibold text-foreground mb-4">Upcoming Inspections</h4>
        <div className="space-y-3">
          {mockData?.upcomingInspections?.map((inspection, index) => (
            <div key={index} className="p-3 bg-muted/30 rounded-md">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-foreground">{inspection?.inspector}</span>
                <div className={`px-2 py-1 rounded-full text-xs border ${getStatusColor(inspection?.status)}`}>
                  {inspection?.status}
                </div>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{inspection?.type}</span>
                <div className="flex items-center space-x-2">
                  <Icon name="Calendar" size={12} />
                  <span>{formatDate(inspection?.date)}</span>
                  <span className="text-accent font-medium">
                    ({getDaysUntil(inspection?.date)} days)
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ComplianceStatus;