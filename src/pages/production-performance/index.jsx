import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import ExecutiveSummaryCard from './components/ExecutiveSummaryCard';
import ProductionChart from './components/ProductionChart';
import PerformanceRankingTable from './components/PerformanceRankingTable';
import BatchAnalyticsGrid from './components/BatchAnalyticsGrid';
import GlobalControls from './components/GlobalControls';

const ProductionPerformance = () => {
  const [selectedFarm, setSelectedFarm] = useState('farm-1');
  const [reportingPeriod, setReportingPeriod] = useState('monthly');
  const [benchmarkEnabled, setBenchmarkEnabled] = useState(true);
  const [selectedPonds, setSelectedPonds] = useState(['pond1', 'pond2', 'pond3', 'pond4', 'pond5']);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  // Executive summary data
  const executiveSummaryData = [
    {
      title: 'Production Yield',
      value: '18,000',
      unit: 'kg',
      change: '+12.5%',
      changeType: 'positive',
      sparklineData: [65, 72, 68, 75, 82, 78, 85, 90, 88, 95],
      icon: 'TrendingUp',
      color: 'primary'
    },
    {
      title: 'Feed Efficiency',
      value: '1.4',
      unit: 'FCR',
      change: '-8.2%',
      changeType: 'positive',
      sparklineData: [85, 82, 78, 75, 72, 70, 68, 65, 62, 60],
      icon: 'Zap',
      color: 'success'
    },
    {
      title: 'Cost per Kilogram',
      value: '$4.25',
      unit: '',
      change: '-5.1%',
      changeType: 'positive',
      sparklineData: [95, 92, 88, 85, 82, 80, 78, 75, 72, 70],
      icon: 'DollarSign',
      color: 'warning'
    },
    {
      title: 'Revenue Forecast',
      value: '$76,500',
      unit: '',
      change: '+18.7%',
      changeType: 'positive',
      sparklineData: [45, 52, 58, 65, 72, 78, 85, 88, 92, 95],
      icon: 'Target',
      color: 'success'
    }
  ];

  // Add mock data for components
  const productionChartData = {
    datasets: [
      {
        label: 'Production Yield',
        data: [65, 72, 68, 75, 82, 78, 85, 90, 88, 95],
        borderColor: 'rgb(75, 192, 192)',
        tension: 0.1
      }
    ]
  };

  const performanceRankingData = [
    { rank: 1, pond: 'Pond 1', yield: '95%', efficiency: '1.2 FCR' },
    { rank: 2, pond: 'Pond 3', yield: '92%', efficiency: '1.3 FCR' },
    { rank: 3, pond: 'Pond 2', yield: '88%', efficiency: '1.4 FCR' }
  ];

  const batchAnalyticsData = {
    batches: [
      { id: 'B001', pond: 'Pond 1', status: 'Active', yield: '18000 kg' },
      { id: 'B002', pond: 'Pond 2', status: 'Completed', yield: '16500 kg' }
    ]
  };

  const handlePondToggle = (pondKey) => {
    setSelectedPonds(prev => 
      prev?.includes(pondKey) 
        ? prev?.filter(p => p !== pondKey)
        : [...prev, pondKey]
    );
  };

  const handleRefresh = () => {
    setLastUpdated(new Date());
    // Simulate data refresh
    console.log('Refreshing production performance data...');
  };

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdated(new Date());
    }, 300000); // Update every 5 minutes

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <Helmet>
        <title>Production Performance - AquaHealth Monitor</title>
        <meta name="description" content="Comprehensive ROI optimization insights and multi-pond comparative analytics for strategic aquaculture decision-making" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-16">
          <div className="max-w-7xl mx-auto px-6 py-8">
            {/* Page Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">Production Performance</h1>
              <p className="text-muted-foreground">
                Comprehensive ROI optimization insights and multi-pond comparative analytics for strategic decision-making
              </p>
            </div>

            {/* Global Controls */}
            <GlobalControls
              selectedFarm={selectedFarm}
              onFarmChange={setSelectedFarm}
              reportingPeriod={reportingPeriod}
              onPeriodChange={setReportingPeriod}
              benchmarkEnabled={benchmarkEnabled}
              onBenchmarkToggle={() => setBenchmarkEnabled(!benchmarkEnabled)}
              onRefresh={handleRefresh}
              lastUpdated={lastUpdated}
            />

            {/* Executive Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
              {executiveSummaryData?.map((card, index) => (
                <ExecutiveSummaryCard
                  key={index}
                  title={card?.title}
                  value={card?.value}
                  unit={card?.unit}
                  change={card?.change}
                  changeType={card?.changeType}
                  sparklineData={card?.sparklineData}
                  icon={card?.icon}
                  color={card?.color}
                />
              ))}
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 mb-8">
              {/* Production Chart - 3 columns on desktop */}
              <div className="xl:col-span-3">
                <ProductionChart
                  data={productionChartData}
                  selectedPonds={selectedPonds}
                  onPondToggle={handlePondToggle}
                />
              </div>

              {/* Performance Ranking - 1 column on desktop */}
              <div className="xl:col-span-1">
                <PerformanceRankingTable data={performanceRankingData} />
              </div>
            </div>

            {/* Batch Analytics Grid - Full width */}
            <BatchAnalyticsGrid data={batchAnalyticsData} />
          </div>
        </main>
      </div>
    </>
  );
};

export default ProductionPerformance;