const { z } = require('zod');

const recordSchema = z.object({
  amount: z.number().positive(),
  type: z.enum(['INCOME', 'EXPENSE']),
  category: z.string().min(1),
  date: z.string().datetime(),
  notes: z.string().optional(),
});

module.exports = { recordSchema };