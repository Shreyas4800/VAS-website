const express = require('express');
const userController = require('../controllers/userController');
const { authenticate } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { idParamSchema } = require('../validators/schemas');

const router = express.Router();
router.use(authenticate);
router.get('/me/saved-products', userController.savedProducts);
router.post('/me/saved-products/:id', validate(idParamSchema, 'params'), userController.saveProduct);
router.delete('/me/saved-products/:id', validate(idParamSchema, 'params'), userController.removeSavedProduct);

module.exports = router;
