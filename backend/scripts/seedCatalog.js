const mongoose = require('mongoose');
const connectDB = require('../src/config/db');
const Product = require('../src/models/Product');
const Application = require('../src/models/Application');
const { products, applications } = require('../src/data/seedCatalog');

async function seedCatalog() {
  await connectDB();
  const productsBySlug = new Map();

  for (const product of products) {
    const saved = await Product.findOneAndUpdate({ slug: product.slug }, { $set: product }, { upsert: true, new: true, runValidators: true });
    productsBySlug.set(saved.slug, saved._id);
  }

  for (const application of applications) {
    const relatedProducts = application.productSlugs.map((slug) => productsBySlug.get(slug)).filter(Boolean);
    const { productSlugs, ...fields } = application;
    await Application.findOneAndUpdate({ slug: fields.slug }, { $set: { ...fields, relatedProducts, published: true } }, { upsert: true, new: true, runValidators: true });
  }

  console.log(`Catalog seeded: ${products.length} products, ${applications.length} applications`);
  await mongoose.disconnect();
}

seedCatalog().catch(async (error) => {
  console.error('Catalog seed failed:', error.message);
  await mongoose.disconnect();
  process.exit(1);
});
