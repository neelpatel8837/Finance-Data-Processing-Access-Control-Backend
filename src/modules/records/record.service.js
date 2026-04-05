const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const createRecord = (data, userId) =>
  prisma.financialRecord.create({ data: { ...data, date: new Date(data.date), userId } });

const getRecords = ({ type, category, startDate, endDate, page = 1, limit = 10, search }) => {
  const where = {
    isDeleted: false,
    ...(type && { type }),
    ...(category && { category }),
    ...(search && {
      OR : [
        { category: { contains : search } },
        { notes : { contains : search } },
      ],
    }),
    ...((startDate || endDate) && {
      date: {
        ...(startDate && { gte: new Date(startDate) }),
        ...(endDate && { lte: new Date(endDate) }),
      },
    }),
  };
  return prisma.financialRecord.findMany({
    where,
    skip: (page - 1) * limit,
    take: Number(limit),
    orderBy: { date: 'desc' },
  });
};

const updateRecord = (id, data) =>
  prisma.financialRecord.update({ where: { id }, data: { ...data, date: data.date ? new Date(data.date) : undefined } });

const deleteRecord = (id) =>
  prisma.financialRecord.update({ where: { id }, data: { isDeleted: true } });

module.exports = { createRecord, getRecords, updateRecord, deleteRecord };