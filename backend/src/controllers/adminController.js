const Application = require('../models/Application');
const Inquiry = require('../models/Inquiry');
const Product = require('../models/Product');
const { AppError } = require('../middleware/errors');
const { pagination } = require('./catalogController');

async function listAdminProducts(req, res) {
  const { page = 1, limit = 25 } = req.validatedQuery;
  const [data, total] = await Promise.all([
    Product.find().sort({ published: -1, order: 1, name: 1 }).skip((page - 1) * limit).limit(limit).lean(),
    Product.countDocuments(),
  ]);
  return res.json({ data, pagination: pagination(page, limit, total) });
}

async function createProduct(req, res) {
  const product = await Product.create(req.body);
  return res.status(201).json({ data: product });
}

async function updateProduct(req, res) {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!product) throw new AppError(404, 'Instrument not found', 'PRODUCT_NOT_FOUND');
  return res.json({ data: product });
}

async function archiveProduct(req, res) {
  const product = await Product.findByIdAndUpdate(req.params.id, { published: false }, { new: true });
  if (!product) throw new AppError(404, 'Instrument not found', 'PRODUCT_NOT_FOUND');
  return res.json({ data: { id: product.id, published: product.published } });
}

async function listAdminApplications(req, res) {
  const data = await Application.find().populate('relatedProducts', 'name slug').sort({ order: 1, name: 1 }).lean();
  return res.json({ data });
}

async function createApplication(req, res) {
  const application = await Application.create(req.body);
  return res.status(201).json({ data: application });
}

async function updateApplication(req, res) {
  const application = await Application.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!application) throw new AppError(404, 'Application not found', 'APPLICATION_NOT_FOUND');
  return res.json({ data: application });
}

async function archiveApplication(req, res) {
  const application = await Application.findByIdAndUpdate(req.params.id, { published: false }, { new: true });
  if (!application) throw new AppError(404, 'Application not found', 'APPLICATION_NOT_FOUND');
  return res.json({ data: { id: application.id, published: application.published } });
}

async function updateInquiry(req, res) {
  const inquiry = await Inquiry.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true, runValidators: true }).populate('product', 'name slug');
  if (!inquiry) throw new AppError(404, 'Enquiry not found', 'INQUIRY_NOT_FOUND');
  return res.json({ data: inquiry });
}

async function dashboardSummary(req, res) {
  const [products, applications, newInquiries, allInquiries] = await Promise.all([
    Product.countDocuments({ published: true }),
    Application.countDocuments({ published: true }),
    Inquiry.countDocuments({ status: 'new' }),
    Inquiry.countDocuments(),
  ]);
  return res.json({ data: { products, applications, newInquiries, allInquiries } });
}

module.exports = {
  listAdminProducts,
  createProduct,
  updateProduct,
  archiveProduct,
  listAdminApplications,
  createApplication,
  updateApplication,
  archiveApplication,
  updateInquiry,
  dashboardSummary,
};
