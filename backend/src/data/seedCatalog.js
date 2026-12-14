const products = [
  {
    name: 'Gold Plus X', slug: 'gold-plus-x', series: 'CORE SERIES Â· HIGH PERFORMANCE',
    description: 'Trace-element confidence for demanding steel and foundry environments.', range: 'Up to 56+ elements',
    color: 'amber', image: '/assets/products/gold-plus-x.jpg', tag: 'MOST VERSATILE', category: 'Production scale',
    details: ['Designed for ferrous and non-ferrous metal analysis', 'Fast startup workflow', 'Advanced optical platform'],
    metals: ['ferrous', 'aluminum', 'copper', 'zinc', 'nickel'], targetScale: 'industrial', featured: true, published: true, order: 1,
  },
  {
    name: 'Silver Plus', slug: 'silver-plus', series: 'CORE SERIES Â· EVERYDAY PRECISION',
    description: 'Dependable routine analysis, designed for the pace of production.', range: 'Up to 35+ elements',
    color: 'silver', image: '/assets/products/silver-plus.jpg', tag: 'PRODUCTION READY', category: 'Everyday precision',
    details: ['A practical fit for routine metal testing', 'Optimized for consistent day-to-day use', 'Compact laboratory footprint'],
    metals: ['ferrous', 'aluminum', 'copper', 'zinc', 'nickel'], targetScale: 'growing', featured: true, published: true, order: 2,
  },
  {
    name: 'eMission 2', slug: 'emission-2', series: 'CORE SERIES - COMPACT FOOTPRINT',
    description: 'A capable first step into in-house metal analysis, with room to grow.', range: '15+ elements, expandable',
    color: 'ruby', image: '/assets/products/emission-2.jpg', tag: 'MADE TO SCALE', category: 'Growing operations',
    details: ['Expandable configuration options', 'Straightforward operator experience', 'Built for compact laboratories'],
    metals: ['ferrous', 'aluminum', 'copper', 'zinc', 'nickel'], targetScale: 'startup', featured: false, published: true, order: 3,
  },
];

const applications = [
  { name: 'Steel & Iron', slug: 'steel-and-iron', metal: 'ferrous', industries: ['Foundries', 'Steel plants', 'Auto components'], description: 'Elemental analysis to support grade checks and process control for ferrous alloys.', useCases: ['Incoming material checks', 'Melt chemistry control', 'Final grade verification'], productSlugs: ['gold-plus-x', 'silver-plus', 'emission-2'], order: 1 },
  { name: 'Aluminium', slug: 'aluminium', metal: 'aluminum', industries: ['Aluminium foundries', 'Die casting', 'Extrusion'], description: 'Routine chemistry checks for aluminium alloys used in production and quality laboratories.', useCases: ['Alloy identification', 'Melt control', 'Incoming scrap checks'], productSlugs: ['gold-plus-x', 'silver-plus', 'emission-2'], order: 2 },
  { name: 'Copper, Brass & Bronze', slug: 'copper-alloys', metal: 'copper', industries: ['Copper extrusion', 'Foundries', 'Recycling'], description: 'Support reliable chemistry checks for copper and copper-based alloy workflows.', useCases: ['Alloy verification', 'Charge checks', 'Product quality control'], productSlugs: ['gold-plus-x', 'silver-plus', 'emission-2'], order: 3 },
  { name: 'Zinc & Nickel', slug: 'zinc-and-nickel', metal: 'zinc', industries: ['Zamak producers', 'Metal recyclers', 'Specialty alloy labs'], description: 'Analyze zinc and nickel alloy samples as part of a consistent material-control workflow.', useCases: ['Material sorting', 'Alloy verification', 'Production quality checks'], productSlugs: ['gold-plus-x', 'silver-plus', 'emission-2'], order: 4 },
  { name: 'Commercial Laboratories', slug: 'commercial-laboratories', metal: 'other', industries: ['Testing laboratories', 'Quality labs'], description: 'Flexible OES workflows for laboratories serving a range of metal producers.', useCases: ['Routine sample testing', 'Customer material verification', 'Quality records'], productSlugs: ['gold-plus-x', 'silver-plus'], order: 5 },
];

module.exports = { products, applications };

