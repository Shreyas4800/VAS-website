const express = require('express');
const adminController = require('../controllers/adminController');
const inquiryController = require('../controllers/inquiryController');
const { authenticate, requireAdmin } = require('../middleware/auth');
const validate = require('../middleware/validate');
const {
  applicationSchema,
  applicationUpdateSchema,
  idParamSchema,
  inquiryQuerySchema,
  paginationQuerySchema,
  productSchema,
  productUpdateSchema,
  statusSchema,
} = require('../validators/schemas');

const router = express.Router();
router.use(authenticate, requireAdmin);

router.get('/dashboard', adminController.dashboardSummary);

router.get('/products', validate(paginationQuerySchema, 'query'), adminController.listAdminProducts);
router.post('/products', validate(productSchema), adminController.createProduct);
router.patch('/products/:id', validate(idParamSchema, 'params'), validate(productUpdateSchema), adminController.updateProduct);
router.delete('/products/:id', validate(idParamSchema, 'params'), adminController.archiveProduct);

router.get('/applications', adminController.listAdminApplications);
router.post('/applications', validate(applicationSchema), adminController.createApplication);
router.patch('/applications/:id', validate(idParamSchema, 'params'), validate(applicationUpdateSchema), adminController.updateApplication);
router.delete('/applications/:id', validate(idParamSchema, 'params'), adminController.archiveApplication);

router.get('/inquiries', validate(inquiryQuerySchema, 'query'), inquiryController.listInquiries);
router.patch('/inquiries/:id/status', validate(idParamSchema, 'params'), validate(statusSchema), adminController.updateInquiry);

module.exports = router;
