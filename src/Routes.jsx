import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import FishHealthAnalytics from './pages/fish-health-analytics';
import ProductionPerformance from './pages/production-performance';
import RealTimeMonitoring from './pages/real-time-monitoring';
import WaterQualityInsights from './pages/water-quality-insights';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<RealTimeMonitoring />} />
        <Route path="/fish-health-analytics" element={<FishHealthAnalytics />} />
        <Route path="/production-performance" element={<ProductionPerformance />} />
        <Route path="/real-time-monitoring" element={<RealTimeMonitoring />} />
        <Route path="/water-quality-insights" element={<WaterQualityInsights />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
