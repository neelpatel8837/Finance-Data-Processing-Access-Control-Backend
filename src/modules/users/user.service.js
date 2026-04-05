const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const getAllUsers = () =>
  prisma.user.findMany({
    select: { id: true, name: true, email: true, role: true, isActive: true, createdAt: true },
  });

const getUserById = (id) =>
  prisma.user.findUnique({
    where: { id },
    select: { id: true, name: true, email: true, role: true, isActive: true, createdAt: true },
  });

const updateUser = (id, data) =>
  prisma.user.update({
    where: { id },
    data,
    select: { id: true, name: true, email: true, role: true, isActive: true },
  });

const deleteUser = (id) =>
  prisma.user.update({
    where: { id },
    data: { isActive: false }, // soft delete — just deactivates
  });

module.exports = { getAllUsers, getUserById, updateUser, deleteUser };