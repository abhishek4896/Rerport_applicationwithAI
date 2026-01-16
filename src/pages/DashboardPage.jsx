import React from 'react';
import { LayoutDashboard } from 'lucide-react';
import PageHeader from '../components/shared/PageHeader';
import TileGrid from '../components/dashboard/TileGrid';

const DashboardPage = ({ onNavigate }) => {
  return (
    <div className="p-6">
      {/* Page Header - No back button for dashboard */}
      <PageHeader
        title="Dashboard"
        subtitle="Create and manage sustainability and ESG reports"
        showBackButton={false}
      />

      {/* Tile Grid */}
      <TileGrid onNavigate={onNavigate} />
    </div>
  );
};

export default DashboardPage;