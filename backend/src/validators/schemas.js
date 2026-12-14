const { z } = require('zod');

const passwordSchema = z.string().min(12).max(72).refine((value) => Buffer.byteLength(value, 'utf8') <= 72, 'Password must be at most 72 bytes');
const slugSchema = z.string().trim().toLowerCase().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

const registerSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().toLowerCase().email().max(254),
  password: passwordSchema,
}).strict();

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  password: z.string().min(1).max(72),
}).strict();

const productSchema = z.object({
  name: z.string().trim().min(2).max(120),
  slug: slugSchema,
  series: z.string().trim().min(2).max(120),
  description: z.string().trim().min(10).max(500),
  range: z.string().trim().min(2).max(120),
  color: z.enum(['amber', 'silver', 'ruby']),
  image: z.string().trim().min(1).max(300),
  tag: z.string().trim().min(2).max(60),
  category: z.string().trim().min(2).max(80),
  details: z.array(z.string().trim().min(2).max(300)).max(20).default([]),
  metals: z.array(z.enum(['ferrous', 'aluminum', 'copper', 'zinc', 'nickel'])).max(5).default([]),
  targetScale: z.enum(['startup', 'growing', 'industrial']).default('growing'),
  featured: z.boolean().default(false),
  published: z.boolean().default(true),
  order: z.number().int().min(0).max(10000).default(0),
}).strict();

const productUpdateSchema = productSchema.partial().strict();

const applicationSchema = z.object({
  name: z.string().trim().min(2).max(120),
  slug: slugSchema,
  metal: z.enum(['ferrous', 'aluminum', 'copper', 'zinc', 'nickel', 'other']),
  industries: z.array(z.string().trim().min(2).max(100)).max(20).default([]),
  description: z.string().trim().min(10).max(800),
  useCases: z.array(z.string().trim().min(2).max(300)).max(20).default([]),
  relatedProducts: z.array(z.string().regex(/^[a-f\d]{24}$/i)).max(30).default([]),
  published: z.boolean().default(true),
  order: z.number().int().min(0).max(10000).default(0),
}).strict();

const applicationUpdateSchema = applicationSchema.partial().strict();

const inquirySchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().toLowerCase().email().max(254),
  company: z.string().trim().max(160).optional().default(''),
  productId: z.string().regex(/^[a-f\d]{24}$/i).optional(),
  productName: z.string().trim().max(120).optional().default(''),
  application: z.string().trim().max(120).optional().default(''),
  message: z.string().trim().min(10).max(4000),
  source: z.enum(['website', 'product-finder']).optional().default('website'),
}).strict();

const recommendationSchema = z.object({
  metalFamily: z.enum(['ferrous', 'aluminum', 'copper', 'zinc', 'nickel']),
  operationScale: z.enum(['startup', 'growing', 'industrial']),
  priority: z.enum(['routine', 'trace-elements', 'low-cost']).optional().default('routine'),
}).strict();

const statusSchema = z.object({ status: z.enum(['new', 'contacted', 'qualified', 'closed']) }).strict();
const idParamSchema = z.object({ id: z.string().regex(/^[a-f\d]{24}$/i) });
const slugParamSchema = z.object({ slug: slugSchema });
const inquiryQuerySchema = z.object({
  status: z.enum(['new', 'contacted', 'qualified', 'closed']).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(25),
}).strict();
const productListQuerySchema = z.object({
  q: z.string().trim().min(1).max(100).optional(),
  metal: z.enum(['ferrous', 'aluminum', 'copper', 'zinc', 'nickel']).optional(),
  category: z.string().trim().max(80).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(12),
}).strict();
const applicationQuerySchema = z.object({
  metal: z.enum(['ferrous', 'aluminum', 'copper', 'zinc', 'nickel', 'other']).optional(),
}).strict();
const paginationQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(25),
}).strict();

module.exports = {
  registerSchema,
  loginSchema,
  productSchema,
  productUpdateSchema,
  applicationSchema,
  applicationUpdateSchema,
  inquirySchema,
  recommendationSchema,
  statusSchema,
  idParamSchema,
  slugParamSchema,
  inquiryQuerySchema,
  productListQuerySchema,
  applicationQuerySchema,
  paginationQuerySchema,
};
