const router = require('express').Router();
const { authenticate } = require('../../middlewares/auth.middleware');
const { authorize } = require('../../middlewares/rbac.middleware');
const recordService = require('./record.service');
const { recordSchema } = require('./record.schema');

/**
 * @swagger
 * tags:
 *   name: Records
 *   description: Financial records management
 */

router.use(authenticate);

/**
 * @swagger
 * /api/records:
 *   get:
 *     summary: Get all financial records with optional filters
 *     tags: [Records]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *           enum: [INCOME, EXPENSE]
 *         description: Filter by type
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *         description: Filter by category
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search in category or notes
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *         description: "Start date example: 2024-01-01T00:00:00.000Z"
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *         description: "End date example: 2024-01-31T00:00:00.000Z"
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: Page number (default 1)
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Records per page (default 10)
 *     responses:
 *       200:
 *         description: List of records
 */
router.get('/', async (req, res, next) => {
  try {
    const records = await recordService.getRecords(req.query);
    res.json(records);
  } catch (err) { next(err); }
});

/**
 * @swagger
 * /api/records:
 *   post:
 *     summary: Create a new financial record — ADMIN only
 *     tags: [Records]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [amount, type, category, date]
 *             properties:
 *               amount:
 *                 type: number
 *                 example: 50000
 *               type:
 *                 type: string
 *                 enum: [INCOME, EXPENSE]
 *                 example: INCOME
 *               category:
 *                 type: string
 *                 example: Salary
 *               date:
 *                 type: string
 *                 example: "2024-01-01T00:00:00.000Z"
 *               notes:
 *                 type: string
 *                 example: January salary
 *     responses:
 *       201:
 *         description: Record created
 *       403:
 *         description: Access denied
 */
router.post('/', authorize('ADMIN'), async (req, res, next) => {
  try {
    const data = recordSchema.parse(req.body);
    const record = await recordService.createRecord(data, req.user.id);
    res.status(201).json(record);
  } catch (err) { next(err); }
});

/**
 * @swagger
 * /api/records/{id}:
 *   put:
 *     summary: Update a financial record — ADMIN only
 *     tags: [Records]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               amount:
 *                 type: number
 *               type:
 *                 type: string
 *                 enum: [INCOME, EXPENSE]
 *               category:
 *                 type: string
 *               notes:
 *                 type: string
 *     responses:
 *       200:
 *         description: Record updated
 *       403:
 *         description: Access denied
 */
router.put('/:id', authorize('ADMIN'), async (req, res, next) => {
  try {
    const data = recordSchema.partial().parse(req.body);
    const record = await recordService.updateRecord(req.params.id, data);
    res.json(record);
  } catch (err) { next(err); }
});

/**
 * @swagger
 * /api/records/{id}:
 *   delete:
 *     summary: Soft delete a financial record — ADMIN only
 *     tags: [Records]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Record deleted
 *       403:
 *         description: Access denied
 */
router.delete('/:id', authorize('ADMIN'), async (req, res, next) => {
  try {
    await recordService.deleteRecord(req.params.id);
    res.json({ message: 'Record deleted' });
  } catch (err) { next(err); }
});

module.exports = router;