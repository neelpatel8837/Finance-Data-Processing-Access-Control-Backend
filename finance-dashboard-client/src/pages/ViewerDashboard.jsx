import Layout from '../components/Layout';
import RecordsTable from '../components/RecordsTable';

const ViewerDashboard = () => {
  return (
    <Layout>
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
          Financial Records
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-300 mt-1">
          View and search all financial transactions.
        </p>
      </div>
      <RecordsTable />
    </Layout>
  );
};

export default ViewerDashboard;