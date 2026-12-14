const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 120 },
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true, match: /^[a-z0-9]+(?:-[a-z0-9]+)*$/ },
  metal: { type: String, required: true, enum: ['ferrous', 'aluminum', 'copper', 'zinc', 'nickel', 'other'] },
  industries: { type: [String], default: [] },
  description: { type: String, required: true, trim: true, maxlength: 800 },
  useCases: { type: [String], default: [] },
  relatedProducts: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],
  published: { type: Boolean, default: true },
  order: { type: Number, default: 0 },
}, { timestamps: true, versionKey: false });

applicationSchema.index({ published: 1, metal: 1, order: 1 });

module.exports = mongoose.model('Application', applicationSchema);
