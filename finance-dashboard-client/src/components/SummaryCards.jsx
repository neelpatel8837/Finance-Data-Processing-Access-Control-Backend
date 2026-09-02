const SummaryCards = ({ summary }) => {
  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
  };

  const cards = [
    {
      title: 'Total Income',
      value: formatAmount(summary?.totalIncome || 0),
      color: 'bg-green-50 dark:bg-green-900/20 border-green-100 dark:border-green-800',
      valueColor: 'text-green-600 dark:text-green-400',
      icon: '↑',
      iconColor: 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400',
    },
    {
      title: 'Total Expenses',
      value: formatAmount(summary?.totalExpenses || 0),
      color: 'bg-red-50 dark:bg-red-900/20 border-red-100 dark:border-red-800',
      valueColor: 'text-red-600 dark:text-red-400',
      icon: '↓',
      iconColor: 'bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400',
    },
    {
      title: 'Net Balance',
      value: formatAmount(summary?.netBalance || 0),
      color: summary?.netBalance >= 0
        ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-100 dark:border-blue-800'
        : 'bg-orange-50 dark:bg-orange-900/20 border-orange-100 dark:border-orange-800',
      valueColor: summary?.netBalance >= 0
        ? 'text-blue-600 dark:text-blue-400'
        : 'text-orange-600 dark:text-orange-400',
      icon: '=',
      iconColor: summary?.netBalance >= 0
        ? 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400'
        : 'bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-400',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      {cards.map((card) => (
        <div
          key={card.title}
          className={`border rounded-xl p-5 ${card.color}`}
        >
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-300 mb-1">{card.title}</p>
              <p className={`text-2xl font-bold ${card.valueColor}`}>
                {card.value}
              </p>
            </div>
            <span className={`text-sm font-bold px-2 py-1 rounded-lg ${card.iconColor}`}>
              {card.icon}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;