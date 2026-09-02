import { useState, useEffect } from 'react';
import api from '../api/axios';
import RecordModal from './RecordModal';

const AdminRecordsTable = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ type: '', search: '', page: 1, limit: 8 });
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const fetchRecords = async () => {
    setLoading(true);
    try {
      const params = Object.fromEntries(
        Object.entries(filters).filter(([_, v]) => v !== '')
      );
      const res = await api.get('/records', { params });
      setRecords(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchRecords(); }, [filters]);

  const handleDelete = async (id) => {
    try {
      await api.delete(`/records/${id}`);
      setDeleteConfirm(null);
      fetchRecords();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (record) => {
    setSelectedRecord(record);
    setModalOpen(true);
  };

  const handleAdd = () => {
    setSelectedRecord(null);
    setModalOpen(true);
  };

  const formatAmount = (amount) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString('en-IN', {
      day: '2-digit', month: 'short', year: 'numeric',
    });

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">Financial Records</h3>
        <button
          onClick={handleAdd}
          className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded-lg transition w-full sm:w-auto"
        >
          + Add Record
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-wrap md:flex-row gap-3 mb-6">
        <input
          type="text"
          placeholder="Search..."
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value, page: 1 })}
          className="border border-gray-200 dark:border-gray-600 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-48 dark:bg-gray-700 dark:text-white"
        />
        <select
          value={filters.type}
          onChange={(e) => setFilters({ ...filters, type: e.target.value, page: 1 })}
          className="border border-gray-200 dark:border-gray-600 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 dark:text-white"
        >
          <option value="">All Types</option>
          <option value="INCOME">Income</option>
          <option value="EXPENSE">Expense</option>
        </select>
        <button
          onClick={() => setFilters({ type: '', search: '', page: 1, limit: 8 })}
          className="text-sm text-gray-500 dark:text-gray-300 hover:text-gray-700 dark:hover:text-gray-200 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition"
        >
          Clear
        </button>
      </div>

      {/* Mobile Card View */}
      {loading ? (
        <div className="text-center py-12 text-gray-400 dark:text-gray-300 text-sm">Loading...</div>
      ) : records.length === 0 ? (
        <div className="text-center py-12 text-gray-400 dark:text-gray-300 text-sm">No records found.</div>
      ) : (
        <>
          {/* Mobile Cards */}
          <div className="md:hidden space-y-4">
            {records.map((record) => (
              <div key={record.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4 border border-gray-100 dark:border-gray-700">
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
                  <p className="text-sm text-gray-400 dark:text-gray-500 mb-4">
                    {record.notes}
                  </p>
                )}
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(record)}
                    className="flex-1 text-xs text-blue-600 hover:text-blue-800 dark:hover:text-blue-400 px-3 py-2 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900 transition border border-blue-200 dark:border-blue-800"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => setDeleteConfirm(record.id)}
                    className="flex-1 text-xs text-red-500 hover:text-red-700 dark:hover:text-red-400 px-3 py-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900 transition border border-red-200 dark:border-red-800"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto -mx-6 px-6">
            <table className="w-full text-sm min-w-[600px]">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-700">
                  <th className="text-left py-3 px-4 text-gray-500 dark:text-gray-300 font-medium">Category</th>
                  <th className="text-left py-3 px-4 text-gray-500 dark:text-gray-300 font-medium">Type</th>
                  <th className="text-left py-3 px-4 text-gray-500 dark:text-gray-300 font-medium">Amount</th>
                  <th className="text-left py-3 px-4 text-gray-500 dark:text-gray-300 font-medium">Date</th>
                  <th className="text-left py-3 px-4 text-gray-500 dark:text-gray-300 font-medium hidden sm:table-cell">Notes</th>
                  <th className="text-left py-3 px-4 text-gray-500 dark:text-gray-300 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {records.map((record) => (
                  <tr key={record.id} className="border-b border-gray-50 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition">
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
                    <td className="py-3 px-4 text-gray-400 dark:text-gray-500 hidden sm:table-cell">{record.notes || '—'}</td>
                    <td className="py-3 px-4">
                      <div className="flex flex-col sm:flex-row gap-2">
                        <button
                          onClick={() => handleEdit(record)}
                          className="text-xs text-blue-600 hover:text-blue-800 dark:hover:text-blue-400 px-2 py-1 rounded hover:bg-blue-50 dark:hover:bg-blue-900 transition"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => setDeleteConfirm(record.id)}
                          className="text-xs text-red-500 hover:text-red-700 dark:hover:text-red-400 px-2 py-1 rounded hover:bg-red-50 dark:hover:bg-red-900 transition"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* Pagination */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-6">
        <p className="text-sm text-gray-400 dark:text-gray-300">Page {filters.page}</p>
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

      {/* Delete Confirmation */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-xl max-w-sm w-full">
            <h4 className="text-base font-semibold text-gray-800 dark:text-white mb-2">Delete Record?</h4>
            <p className="text-sm text-gray-500 dark:text-gray-300 mb-6">
              This record will be soft deleted and won't appear in the list anymore.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 py-2 rounded-lg text-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteConfirm)}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg text-sm transition"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Record Modal */}
      {modalOpen && (
        <RecordModal
          record={selectedRecord}
          onClose={() => setModalOpen(false)}
          onSave={fetchRecords}
        />
      )}
    </div>
  );
};

export default AdminRecordsTable;