const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const getSummary = async () => {
  const records = await prisma.financialRecord.findMany({ where: { isDeleted: false } });

  const totalIncome = records.filter(r => r.type === 'INCOME').reduce((s, r) => s + r.amount, 0);
  const totalExpenses = records.filter(r => r.type === 'EXPENSE').reduce((s, r) => s + r.amount, 0);

  const categoryTotals = records.reduce((acc, r) => {
    acc[r.category] = (acc[r.category] || 0) + r.amount;
    return acc;
  }, {});

  const recent = await prisma.financialRecord.findMany({
    where: { isDeleted: false },
    orderBy: { createdAt: 'desc' },
    take: 5,
  });

  return { totalIncome, totalExpenses, netBalance: totalIncome - totalExpenses, categoryTotals, recent };
};

const getMonthlyTrends = async () => {
  const records = await prisma.financialRecord.findMany({ where: { isDeleted: false } });
  const trends = {};
  for (const r of records) {
    const key = `${r.date.getFullYear()}-${String(r.date.getMonth() + 1).padStart(2, '0')}`;
    if (!trends[key]) trends[key] = { income: 0, expense: 0 };
    trends[key][r.type === 'INCOME' ? 'income' : 'expense'] += r.amount;
  }
  return trends;
};

module.exports = { getSummary, getMonthlyTrends };