const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 120 },
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true, match: /^[a-z0-9]+(?:-[a-z0-9]+)*$/ },
  series: { type: String, required: true, trim: true, maxlength: 120 },
  description: { type: String, required: true, trim: true, maxlength: 500 },
  range: { type: String, required: true, trim: true, maxlength: 120 },
  color: { type: String, enum: ['amber', 'silver', 'ruby'], default: 'amber' },
  image: { type: String, required: true, trim: true, maxlength: 300 },
  tag: { type: String, required: true, trim: true, maxlength: 60 },
  category: { type: String, required: true, trim: true, maxlength: 80 },
  details: { type: [String], default: [], validate: (items) => items.length <= 20 },
  metals: { type: [String], enum: ['ferrous', 'aluminum', 'copper', 'zinc', 'nickel'], default: [] },
  targetScale: { type: String, enum: ['startup', 'growing', 'industrial'], default: 'growing' },
  featured: { type: Boolean, default: false },
  published: { type: Boolean, default: true },
  order: { type: Number, default: 0, min: 0, max: 10000 },
}, { timestamps: true, versionKey: false });

productSchema.index({ published: 1, featured: -1, order: 1 });
productSchema.index({ metals: 1, targetScale: 1, published: 1 });
productSchema.index({ name: 'text', description: 'text', category: 'text' });

module.exports = mongoose.model('Product', productSchema);
