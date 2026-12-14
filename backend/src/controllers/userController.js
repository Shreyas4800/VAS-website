const Product = require('../models/Product');
const User = require('../models/User');
const { AppError } = require('../middleware/errors');

async function savedProducts(req, res) {
  const user = await User.findById(req.user.id).populate({ path: 'savedProducts', match: { published: true } });
  return res.json({ data: user.savedProducts });
}

async function saveProduct(req, res) {
  const product = await Product.findOne({ _id: req.params.id, published: true }).select('_id');
  if (!product) throw new AppError(404, 'Instrument not found', 'PRODUCT_NOT_FOUND');
  const user = await User.findByIdAndUpdate(req.user.id, { $addToSet: { savedProducts: product._id } }, { new: true }).populate({ path: 'savedProducts', match: { published: true } });
  return res.json({ data: user.savedProducts });
}

async function removeSavedProduct(req, res) {
  const user = await User.findByIdAndUpdate(req.user.id, { $pull: { savedProducts: req.params.id } }, { new: true }).populate({ path: 'savedProducts', match: { published: true } });
  return res.json({ data: user.savedProducts });
}

module.exports = { savedProducts, saveProduct, removeSavedProduct };
