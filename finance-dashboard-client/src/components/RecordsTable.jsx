import { useState, useEffect } from 'react';
import api from '../api/axios';

const RecordsTable = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    type: '',
    category: '',
    search: '',
    page: 1,
    limit: 8,
  });

  const fetchRecords = async () => {
    setLoading(true);
    try {
      const params = Object.fromEntries(
        Object.entries(filters).filter(([_, v]) => v !== '')
      );
      const res = await api.get('/records', { params });
      setRecords(res.data);
    } catch (err) {
      console.error('Records fetch failed', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, [filters]);

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value, page: 1 });
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: '2-digit', month: 'short', year: 'numeric',
    });
  };

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency', currency: 'INR',
    }).format(amount);
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm p-6">

      {/* Filters */}
      <div className="flex flex-col md:flex-wrap md:flex-row gap-3 mb-6">
        <input
          type="text"
          name="search"
          placeholder="Search records..."
          value={filters.search}
          onChange={handleFilterChange}
          className="border border-gray-200 dark:border-gray-600 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-52 dark:bg-gray-800 dark:text-white"
        />
        <select
          name="type"
          value={filters.type}
          onChange={handleFilterChange}
          className="border border-gray-200 dark:border-gray-600 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white"
        >
          <option value="">All Types</option>
          <option value="INCOME">Income</option>
          <option value="EXPENSE">Expense</option>
        </select>
        <input
          type="text"
          name="category"
          placeholder="Filter by category..."
          value={filters.category}
          onChange={handleFilterChange}
          className="border border-gray-200 dark:border-gray-600 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-48 dark:bg-gray-800 dark:text-white"
        />
        <button
          onClick={() => setFilters({ type: '', category: '', search: '', page: 1, limit: 8 })}
          className="text-sm text-gray-500 dark:text-gray-300 hover:text-gray-700 dark:hover:text-gray-200 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition"
        >
          Clear Filters
        </button>
      </div>

      {/* Table */}
      {loading ? (
        <div className="text-center py-12 text-gray-400 dark:text-gray-300 text-sm">Loading records...</div>
      ) : records.length === 0 ? (
        <div className="text-center py-12 text-gray-400 dark:text-gray-300 text-sm">No records found.</div>
      ) : (
        <>
          {/* Mobile Cards */}
          <div className="md:hidden space-y-4">
            {records.map((record) => (
              <div key={record.id} className="bg-white dark:bg-gray-900 rounded-xl shadow-sm p-4 border border-gray-100 dark:border-gray-800">
                <div className="flex justify-between items-start mb-3">
                  <h4 className="text-base font-semibold text-gray-800 dark:text-white">
                    {record.category}
                  </h4>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    record.type === 'INCOME'
                      ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                      : 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
                  }`}>
                    {record.type}
                  </span>
                </div>
                <p className={`text-xl font-bold mb-2 ${
                  record.type === 'INCOME' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                }`}>
                  {record.type === 'EXPENSE' ? '- ' : '+ '}
                  {formatAmount(record.amount)}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                  {formatDate(record.date)}
                </p>
                {record.notes && (
                  <p className="text-sm text-gray-400 dark:text-gray-500">
                    {record.notes}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-sm min-w-[600px]">
              <thead>
                <tr className="border-b border-gray-50 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 transition">
                  <th className="text-left py-3 px-4 text-gray-500 dark:text-gray-300 font-medium">Category</th>
                  <th className="text-left py-3 px-4 text-gray-500 dark:text-gray-300 font-medium">Type</th>
                  <th className="text-left py-3 px-4 text-gray-500 dark:text-gray-300 font-medium">Amount</th>
                  <th className="text-left py-3 px-4 text-gray-500 dark:text-gray-300 font-medium">Date</th>
                  <th className="text-left py-3 px-4 text-gray-500 dark:text-gray-300 font-medium">Notes</th>
                </tr>
              </thead>
              <tbody>
                {records.map((record) => (
                  <tr key={record.id} className="border-b border-gray-50 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition">
                    <td className="py-3 px-4 font-medium text-gray-800 dark:text-white">{record.category}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        record.type === 'INCOME'
                          ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                          : 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
                      }`}>
                        {record.type}
                      </span>
                    </td>
                    <td className={`py-3 px-4 font-semibold ${
                      record.type === 'INCOME' ? 'text-green-600 dark:text-green-300' : 'text-red-600 dark:text-red-300'
                    }`}>
                      {record.type === 'EXPENSE' ? '- ' : '+ '}
                      {formatAmount(record.amount)}
                    </td>
                    <td className="py-3 px-4 text-gray-500 dark:text-gray-300">{formatDate(record.date)}</td>
                    <td className="py-3 px-4 text-gray-400 dark:text-gray-500">{record.notes || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* Pagination */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-6">
        <p className="text-sm text-gray-400 dark:text-gray-300">
          Page {filters.page}
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => setFilters({ ...filters, page: Math.max(1, filters.page - 1) })}
            disabled={filters.page === 1}
            className="px-3 py-1 text-sm border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-40 transition dark:text-white"
          >
            Previous
          </button>
          <button
            onClick={() => setFilters({ ...filters, page: filters.page + 1 })}
            disabled={records.length < filters.limit}
            className="px-3 py-1 text-sm border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-40 transition dark:text-white"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecordsTable;