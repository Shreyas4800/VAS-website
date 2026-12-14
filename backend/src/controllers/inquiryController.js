const Inquiry = require('../models/Inquiry');
const Product = require('../models/Product');
const { AppError } = require('../middleware/errors');
const { pagination } = require('./catalogController');

async function createInquiry(req, res) {
  let product = null;
  if (req.body.productId) {
    product = await Product.findOne({ _id: req.body.productId, published: true }).select('_id name');
    if (!product) throw new AppError(400, 'The selected instrument is unavailable', 'INVALID_PRODUCT');
  }

  const inquiry = await Inquiry.create({
    name: req.body.name,
    email: req.body.email,
    company: req.body.company,
    product: product?._id || null,
    productName: product?.name || req.body.productName,
    application: req.body.application,
    message: req.body.message,
    source: req.body.source,
  });

  return res.status(201).json({ data: { id: inquiry.id, message: 'Your enquiry has been received' } });
}

async function listInquiries(req, res) {
  const { status, page, limit } = req.validatedQuery;
  const filter = status ? { status } : {};
  const [data, total] = await Promise.all([
    Inquiry.find(filter).populate('product', 'name slug').sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
    Inquiry.countDocuments(filter),
  ]);
  return res.json({ data, pagination: pagination(page, limit, total) });
}

module.exports = { createInquiry, listInquiries };
