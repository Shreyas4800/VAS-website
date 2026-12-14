const Product = require('../models/Product');
const Application = require('../models/Application');
const { AppError } = require('../middleware/errors');

const metals = ['ferrous', 'aluminum', 'copper', 'zinc', 'nickel'];

function pagination(page, limit, total) {
  return { page, limit, total, pages: Math.ceil(total / limit) };
}

async function listProducts(req, res) {
  const query = req.validatedQuery || {};
  const page = query.page || 1;
  const limit = query.limit || 12;
  const filter = { published: true };

  if (query.metal && metals.includes(query.metal)) filter.metals = query.metal;
  if (query.category) filter.category = query.category;
  if (query.q) filter.$text = { $search: query.q };

  const [data, total] = await Promise.all([
    Product.find(filter).sort({ featured: -1, order: 1, name: 1 }).skip((page - 1) * limit).limit(limit).lean(),
    Product.countDocuments(filter),
  ]);

  return res.json({ data, pagination: pagination(page, limit, total) });
}

async function getProduct(req, res) {
  const product = await Product.findOne({ slug: req.params.slug, published: true }).lean();
  if (!product) throw new AppError(404, 'Instrument not found', 'PRODUCT_NOT_FOUND');
  return res.json({ data: product });
}

async function listApplications(req, res) {
  const filter = { published: true };
  const query = req.validatedQuery || {};
  if (query.metal && metals.includes(query.metal)) filter.metal = query.metal;
  const data = await Application.find(filter).populate({ path: 'relatedProducts', match: { published: true }, select: 'name slug image range' }).sort({ order: 1, name: 1 }).lean();
  return res.json({ data });
}

async function recommendProducts(req, res) {
  const { metalFamily, operationScale, priority } = req.body;
  const candidates = await Product.find({ published: true }).lean();

  const recommendations = candidates.map((product) => {
    const reasons = [];
    let score = 0;

    if (product.metals.includes(metalFamily)) {
      score += 4;
      reasons.push(`Configured for ${metalFamily} analysis`);
    }
    if (product.targetScale === operationScale) {
      score += 3;
      reasons.push(`Positioned for ${operationScale} operations`);
    }
    if (priority === 'trace-elements' && /gold|platinum/i.test(product.name)) {
      score += 2;
      reasons.push('A higher-performance range may suit trace-element priorities');
    }
    if (priority === 'low-cost' && /emission/i.test(product.name)) {
      score += 2;
      reasons.push('A compact entry point may suit cost-conscious labs');
    }
    if (priority === 'routine' && /silver/i.test(product.name)) {
      score += 1;
      reasons.push('Designed for routine metal testing');
    }

    return { product, score, reasons };
  }).sort((a, b) => b.score - a.score || a.product.order - b.product.order).slice(0, 3);

  return res.json({
    data: recommendations,
    note: 'These suggestions are a starting point. Confirm model configuration and element coverage with a VAS specialist.',
  });
}

module.exports = { listProducts, getProduct, listApplications, recommendProducts, pagination };
