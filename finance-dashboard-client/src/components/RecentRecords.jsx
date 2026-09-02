const RecentRecords = ({ recent }) => {
  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: '2-digit', month: 'short', year: 'numeric',
    });
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
      <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-6">Recent Transactions</h3>
      {recent?.length === 0 ? (
        <div className="text-center py-8 text-gray-400 dark:text-gray-300 text-sm">
          No recent transactions.
        </div>
      ) : (
        <div className="space-y-3">
          {recent?.map((record) => (
            <div
              key={record.id}
              className="flex justify-between items-center py-2 border-b border-gray-50 dark:border-gray-700 last:border-0"
            >
              <div>
                <p className="text-sm font-medium text-gray-800 dark:text-white">
                  {record.category}
                </p>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
                  {formatDate(record.date)}
                </p>
              </div>
              <span className={`text-sm font-semibold ${
                record.type === 'INCOME'
                  ? 'text-green-600 dark:text-green-400'
                  : 'text-red-600 dark:text-red-400'
              }`}>
                {record.type === 'INCOME' ? '+' : '-'}
                {formatAmount(record.amount)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecentRecords;