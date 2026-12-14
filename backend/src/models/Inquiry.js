const mongoose = require('mongoose');

const inquirySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, minlength: 2, maxlength: 120 },
  email: { type: String, required: true, lowercase: true, trim: true, maxlength: 254 },
  company: { type: String, trim: true, maxlength: 160, default: '' },
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', default: null },
  productName: { type: String, trim: true, maxlength: 120, default: '' },
  application: { type: String, trim: true, maxlength: 120, default: '' },
  message: { type: String, required: true, trim: true, minlength: 10, maxlength: 4000 },
  status: { type: String, enum: ['new', 'contacted', 'qualified', 'closed'], default: 'new' },
  source: { type: String, enum: ['website', 'product-finder', 'admin'], default: 'website' },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
}, { timestamps: true, versionKey: false });

inquirySchema.index({ status: 1, createdAt: -1 });
inquirySchema.index({ email: 1, createdAt: -1 });

module.exports = mongoose.model('Inquiry', inquirySchema);
