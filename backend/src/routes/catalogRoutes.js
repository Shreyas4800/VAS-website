const express = require('express');
const catalogController = require('../controllers/catalogController');
const validate = require('../middleware/validate');
const { productListQuerySchema, applicationQuerySchema, slugParamSchema, recommendationSchema } = require('../validators/schemas');

const router = express.Router();

router.get('/products', validate(productListQuerySchema, 'query'), catalogController.listProducts);
router.get('/products/:slug', validate(slugParamSchema, 'params'), catalogController.getProduct);
router.get('/applications', validate(applicationQuerySchema, 'query'), catalogController.listApplications);
router.post('/recommendations', validate(recommendationSchema), catalogController.recommendProducts);

module.exports = router;
