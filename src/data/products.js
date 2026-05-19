const products = [
  {
    id: 'P-1001',
    name: 'Organic Spinach',
    description: 'Freshly picked organic spinach leaves, rich in iron and vitamins.',
    price: 4.5,
    category: 'Leafy Greens',
    stock: 124,
    status: 'Available',
    image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'P-1002',
    name: 'Heirloom Tomatoes',
    description: 'Sweet heirloom tomatoes grown in nutrient rich soil.',
    price: 5.25,
    category: 'Vegetables',
    stock: 88,
    status: 'Available',
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'P-1003',
    name: 'Organic Kale Mix',
    description: 'Curly and lacinato kale blend, perfect for salads.',
    price: 6.0,
    category: 'Leafy Greens',
    stock: 67,
    status: 'Available',
    image: 'https://images.unsplash.com/photo-1524179091875-bf99a9a6af57?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'P-1004',
    name: 'Rainbow Carrots',
    description: 'Multi-colored heirloom carrots, sweet and crunchy.',
    price: 3.75,
    category: 'Root Vegetables',
    stock: 210,
    status: 'Available',
    image: 'https://images.unsplash.com/photo-1582515073490-39981397c445?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'P-1005',
    name: 'Bell Pepper Trio',
    description: 'Red, yellow and green peppers harvested at peak ripeness.',
    price: 4.99,
    category: 'Vegetables',
    stock: 0,
    status: 'Out of Stock',
    image: 'https://images.unsplash.com/photo-1525607551316-4a8e16d1f9ba?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'P-1006',
    name: 'Wild Arugula',
    description: 'Peppery wild arugula, hand-harvested daily.',
    price: 5.5,
    category: 'Leafy Greens',
    stock: 45,
    status: 'Available',
    image: 'https://images.unsplash.com/photo-1622205313162-be1d5712a43f?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'P-1007',
    name: 'Purple Cauliflower',
    description: 'Rare purple cauliflower variety, rich in antioxidants.',
    price: 7.25,
    category: 'Vegetables',
    stock: 32,
    status: 'Available',
    image: 'https://images.unsplash.com/photo-1568584711271-9461ddf2a87c?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'P-1008',
    name: 'Microgreens Pack',
    description: 'Assorted microgreens including pea, radish and sunflower.',
    price: 8.99,
    category: 'Microgreens',
    stock: 56,
    status: 'Available',
    image: 'https://images.unsplash.com/photo-1610348725531-843dff563e2c?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'P-1009',
    name: 'Organic Strawberries',
    description: 'Sweet organic strawberries, pesticide free.',
    price: 6.5,
    category: 'Fruits',
    stock: 78,
    status: 'Available',
    image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'P-1010',
    name: 'Fresh Basil',
    description: 'Aromatic basil leaves, perfect for pesto and pasta.',
    price: 3.25,
    category: 'Herbs',
    stock: 92,
    status: 'Available',
    image: 'https://images.unsplash.com/photo-1618375569909-3c8616cf663b?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'P-1011',
    name: 'Heritage Eggplant',
    description: 'Slender heritage eggplants with mild flavor.',
    price: 4.25,
    category: 'Vegetables',
    stock: 41,
    status: 'Available',
    image: 'https://images.unsplash.com/photo-1659261200833-ec8761558af7?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'P-1012',
    name: 'Golden Beets',
    description: 'Sweet golden beets, milder than red varieties.',
    price: 4.75,
    category: 'Root Vegetables',
    stock: 0,
    status: 'Out of Stock',
    image: 'https://images.unsplash.com/photo-1593105544559-ecb03bf76f50?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'P-1013',
    name: 'Sugar Snap Peas',
    description: 'Crisp sugar snap peas, sweet and crunchy.',
    price: 5.5,
    category: 'Vegetables',
    stock: 64,
    status: 'Available',
    image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'P-1014',
    name: 'Cherry Tomato Medley',
    description: 'Mixed varieties of cherry tomatoes in red, yellow and orange.',
    price: 4.95,
    category: 'Vegetables',
    stock: 102,
    status: 'Available',
    image: 'https://images.unsplash.com/photo-1546470427-227df1e3c5d2?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'P-1015',
    name: 'Fresh Mint',
    description: 'Fragrant spearmint leaves, freshly harvested.',
    price: 2.99,
    category: 'Herbs',
    stock: 85,
    status: 'Available',
    image: 'https://images.unsplash.com/photo-1628557044797-f21a177c37ec?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'P-1016',
    name: 'Butternut Squash',
    description: 'Sweet butternut squash, perfect for fall recipes.',
    price: 5.99,
    category: 'Vegetables',
    stock: 38,
    status: 'Available',
    image: 'https://images.unsplash.com/photo-1570586437263-ab629fccc818?auto=format&fit=crop&q=80&w=400'
  }
];

export default products;
