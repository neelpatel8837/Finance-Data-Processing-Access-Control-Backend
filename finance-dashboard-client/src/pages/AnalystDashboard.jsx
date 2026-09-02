import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import SummaryCards from '../components/SummaryCards';
import TrendsChart from '../components/TrendsChart';
import CategoryBreakdown from '../components/CategoryBreakdown';
import RecentRecords from '../components/RecentRecords';
import RecordsTable from '../components/RecordsTable';
import api from '../api/axios';

const AnalystDashboard = () => {
  const [summary, setSummary] = useState(null);
  const [trends, setTrends] = useState({});
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    try {
      const [summaryRes, trendsRes] = await Promise.all([
        api.get('/dashboard/summary'),
        api.get('/dashboard/trends'),
      ]);
      setSummary(summaryRes.data);
      setTrends(trendsRes.data);
    } catch (err) {
      console.error('Dashboard fetch failed', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchDashboardData(); }, []);

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-96 text-gray-400 dark:text-gray-300 text-sm">
          Loading dashboard...
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
          Analytics Dashboard
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-300 mt-1">
          Overview of financial performance and trends.
        </p>
      </div>
      <SummaryCards summary={summary} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <TrendsChart trends={trends} />
        <CategoryBreakdown categoryTotals={summary?.categoryTotals} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-1">
          <RecentRecords recent={summary?.recent} />
        </div>
        <div className="md:col-span-2">
          <RecordsTable />
        </div>
      </div>
    </Layout>
  );
};

export default AnalystDashboard;