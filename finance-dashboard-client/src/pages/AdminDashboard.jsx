import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import SummaryCards from '../components/SummaryCards';
import TrendsChart from '../components/TrendsChart';
import CategoryBreakdown from '../components/CategoryBreakdown';
import AdminRecordsTable from '../components/AdminRecordsTable';
import UserManagement from '../components/UserManagement';
import api from '../api/axios';

const AdminDashboard = () => {
  const [summary, setSummary] = useState(null);
  const [trends, setTrends] = useState({});
  const [activeTab, setActiveTab] = useState('overview');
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
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchDashboardData(); }, []);

  const tabs = [
    { key: 'overview', label: 'Overview' },
    { key: 'records', label: 'Records' },
    { key: 'users', label: 'Users' },
  ];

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
          Admin Dashboard
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-300 mt-1">
          Manage records, users and view analytics.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg w-fit md:w-auto overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 text-sm rounded-md transition font-medium whitespace-nowrap ${
              activeTab === tab.key
                ? 'bg-white dark:bg-gray-700 text-gray-800 dark:text-white shadow-sm'
                : 'text-gray-500 dark:text-gray-300 hover:text-gray-700 dark:hover:text-gray-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <div>
          <SummaryCards summary={summary} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <TrendsChart trends={trends} />
            <CategoryBreakdown categoryTotals={summary?.categoryTotals} />
          </div>
        </div>
      )}
      {activeTab === 'records' && <AdminRecordsTable />}
      {activeTab === 'users' && <UserManagement />}
    </Layout>
  );
};

export default AdminDashboard;