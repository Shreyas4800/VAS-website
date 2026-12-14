const express = require('express');
const rateLimit = require('express-rate-limit');
const inquiryController = require('../controllers/inquiryController');
const validate = require('../middleware/validate');
const { inquirySchema } = require('../validators/schemas');

const router = express.Router();
const inquiryLimiter = rateLimit({ windowMs: 10 * 60 * 1000, limit: 5, standardHeaders: 'draft-8', legacyHeaders: false });

router.post('/', inquiryLimiter, validate(inquirySchema), inquiryController.createInquiry);

module.exports = router;
