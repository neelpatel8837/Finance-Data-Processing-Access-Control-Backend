const CategoryBreakdown = ({ categoryTotals }) => {
  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
  };

  const total = Object.values(categoryTotals || {}).reduce((a, b) => a + b, 0);

  const colors = [
    'bg-blue-500', 'bg-green-500', 'bg-amber-500',
    'bg-purple-500', 'bg-red-500', 'bg-teal-500',
  ];

  const entries = Object.entries(categoryTotals || {});

  if (entries.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
        <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">Category Breakdown</h3>
        <div className="text-center py-12 text-gray-400 dark:text-gray-300 text-sm">
          No category data available.
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
      <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-6">Category Breakdown</h3>
      <div className="space-y-4">
        {entries.map(([category, amount], index) => {
          const percentage = total > 0
            ? ((amount / total) * 100).toFixed(1)
            : 0;
          return (
            <div key={category}>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-700 dark:text-gray-300 font-medium">{category}</span>
                <span className="text-gray-500 dark:text-gray-400">
                  {formatAmount(amount)} — {percentage}%
                </span>
              </div>
              <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2">
                <div
                  className={`${colors[index % colors.length]} h-2 rounded-full transition-all`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryBreakdown;