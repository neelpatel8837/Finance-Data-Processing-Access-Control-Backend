import { useState, useEffect } from 'react';
import api from '../api/axios';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const res = await api.get('/users');
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleRoleChange = async (id, role) => {
    try {
      await api.put(`/users/${id}`, { role });
      fetchUsers();
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleStatus = async (id, isActive) => {
    try {
      await api.put(`/users/${id}`, { isActive: !isActive });
      fetchUsers();
    } catch (err) {
      console.error(err);
    }
  };

  const roleColor = {
    ADMIN: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300',
    ANALYST: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300',
    VIEWER: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
      <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-6">User Management</h3>

      {loading ? (
        <div className="text-center py-8 text-gray-400 dark:text-gray-300 text-sm">Loading users...</div>
      ) : (
        <>
          {/* Mobile Cards */}
          <div className="md:hidden space-y-4">
            {users.map((user) => (
              <div key={user.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4 border border-gray-100 dark:border-gray-700">
                <div className="flex justify-between items-start mb-3">
                  <h4 className="text-base font-semibold text-gray-800 dark:text-white">
                    {user.name}
                  </h4>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${roleColor[user.role]}`}>
                    {user.role}
                  </span>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                  {user.email}
                </p>
                <div className="flex items-center gap-3 mb-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    user.isActive
                      ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-300'
                  }`}>
                    {user.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <div className="space-y-2">
                  <select
                    value={user.role}
                    onChange={(e) => handleRoleChange(user.id, e.target.value)}
                    className="w-full text-xs border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white dark:bg-gray-700 dark:text-white"
                  >
                    <option value="VIEWER">Viewer</option>
                    <option value="ANALYST">Analyst</option>
                    <option value="ADMIN">Admin</option>
                  </select>
                  <button
                    onClick={() => handleToggleStatus(user.id, user.isActive)}
                    className={`w-full text-xs px-3 py-2 rounded-lg transition ${
                      user.isActive
                        ? 'text-red-500 hover:bg-red-50 dark:hover:bg-red-900 border border-red-200 dark:border-red-800'
                        : 'text-green-600 hover:bg-green-50 dark:hover:bg-green-900 border border-green-200 dark:border-green-800'
                    }`}
                  >
                    {user.isActive ? 'Deactivate' : 'Activate'}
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
                  <th className="text-left py-3 px-4 text-gray-500 dark:text-gray-300 font-medium">Name</th>
                  <th className="text-left py-3 px-4 text-gray-500 dark:text-gray-300 font-medium hidden sm:table-cell">Email</th>
                  <th className="text-left py-3 px-4 text-gray-500 dark:text-gray-300 font-medium">Role</th>
                  <th className="text-left py-3 px-4 text-gray-500 dark:text-gray-300 font-medium">Status</th>
                  <th className="text-left py-3 px-4 text-gray-500 dark:text-gray-300 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border-b border-gray-50 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                    <td className="py-3 px-4 font-medium text-gray-800 dark:text-white">{user.name}</td>
                    <td className="py-3 px-4 text-gray-500 dark:text-gray-300 hidden sm:table-cell">{user.email}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${roleColor[user.role]}`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        user.isActive
                          ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-300'
                      }`}>
                        {user.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex flex-col sm:flex-row gap-2 items-start sm:items-center">
                        <select
                          value={user.role}
                          onChange={(e) => handleRoleChange(user.id, e.target.value)}
                          className="text-xs border border-gray-200 dark:border-gray-600 rounded-lg px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white dark:bg-gray-700 dark:text-white w-full sm:w-auto"
                        >
                          <option value="VIEWER">Viewer</option>
                          <option value="ANALYST">Analyst</option>
                          <option value="ADMIN">Admin</option>
                        </select>
                        <button
                          onClick={() => handleToggleStatus(user.id, user.isActive)}
                          className={`text-xs px-2 py-1 rounded-lg transition w-full sm:w-auto ${
                            user.isActive
                              ? 'text-red-500 hover:bg-red-50 dark:hover:bg-red-900'
                              : 'text-green-600 hover:bg-green-50 dark:hover:bg-green-900'
                          }`}
                        >
                          {user.isActive ? 'Deactivate' : 'Activate'}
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
    </div>
  );
};

export default UserManagement;