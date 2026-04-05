const router = require('express').Router();
const { authenticate } = require('../../middlewares/auth.middleware');
const { authorize } = require('../../middlewares/rbac.middleware');
const dashboardService = require('./dashboard.service');

/**
 * @swagger
 * tags:
 *    name: Dashboard
 *    description: Summary and trend analytics - ANALYST and ADMIN only
 */

router.use(authenticate);
router.use(authorize('ANALYST', 'ADMIN')); 

/**
 * @swagger
 * /api/dashboard/summary:
 *    get:
 *      summary: Get total income, expenses, net balance, category totals and recent records
 *      tags: [Dashboard]
 *      security:
 *        - bearerAuth: []
 *      response:
 *        200:
 *          description: Dashboard summary
 *          content: 
 *            application/json:
 *              example:
 *                totalIncome: 70000
 *                totalExepenses: 20000
 *                netBalance: 50000
 *                categoryTotals:
 *                   Salary: 50000
 *                   Freelance: 20000
 *                recent: []
 *          403:
 *            description: Access denied
 */

router.get('/summary', async (req, res, next) => {
  try {
    res.json(await dashboardService.getSummary());
  } catch (err) { next(err); }
});

/**
 * @swagger
 * /api/dashboard/trends:
 *    get:
 *      summary: Get month-wise income and expense breakdown
 *      tags: [Dashboard]
 *      security:
 *        - bearerAuth: []
 *      response:
 *        200:
 *          description: Monthly trends
 *          content: 
 *            application/json:
 *              example:
 *                2026-02:
 *                  income: 50000
 *                  expense: 15000
 *                2026-03:
 *                  income: 20000
 *                  expense: 5000
 *          403:
 *            description: Access denied
 */

router.get('/trends', async (req, res, next) => {
  try {
    res.json(await dashboardService.getMonthlyTrends());
  } catch (err) { next(err); }
});

module.exports = router;