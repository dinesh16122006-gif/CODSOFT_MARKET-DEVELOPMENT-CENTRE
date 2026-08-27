// Seed data for Market Development Centre (MDC)

export const CATEGORIES = [
  {
    id: 'electronics',
    name: 'Electronics',
    icon: 'Laptop',
    description: 'Smartphones, Laptops, Audio & Wearables',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=600&q=80',
    itemCount: 8
  },
  {
    id: 'fashion',
    name: 'Fashion',
    icon: 'Shirt',
    description: 'Men, Women & Kids Apparel, Footwear',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=600&q=80',
    itemCount: 6
  },
  {
    id: 'home-kitchen',
    name: 'Home & Kitchen',
    icon: 'Home',
    description: 'Cookware, Bedding, Decor & Appliances',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80',
    itemCount: 5
  },
  {
    id: 'grocery',
    name: 'Grocery',
    icon: 'ShoppingBag',
    description: 'Grains, Spices, Dry Fruits & Essentials',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80',
    itemCount: 5
  },
  {
    id: 'beauty',
    name: 'Beauty',
    icon: 'Sparkles',
    description: 'Skincare, Haircare & Organic Cosmetics',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80',
    itemCount: 4
  },
  {
    id: 'books',
    name: 'Books',
    icon: 'BookOpen',
    description: 'Self-help, Tech, Fiction & Academics',
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80',
    itemCount: 3
  },
  {
    id: 'sports',
    name: 'Sports',
    icon: 'Activity',
    description: 'Fitness Equipment, Gear & Activewear',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80',
    itemCount: 4
  },
  {
    id: 'accessories',
    name: 'Accessories',
    icon: 'Watch',
    description: 'Watches, Bags, Wallets & Sunglasses',
    image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=600&q=80',
    itemCount: 3
  },
  {
    id: 'agriculture-local',
    name: 'Agriculture / Local Products',
    icon: 'Wheat',
    description: 'Farm Honey, Native Seeds & Handlooms',
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=600&q=80',
    itemCount: 4
  }
];

export const SELLERS = [
  {
    id: 'seller-1',
    userId: 'user-seller-1',
    storeName: 'Apex Tech Hub',
    email: 'seller@apextech.com',
    phone: '+91 98450 11223',
    status: 'approved',
    rating: 4.8,
    totalSales: 184500,
    totalOrders: 42,
    description: 'Official distributor for premium computing, smart wearables, and audio gear.',
    image: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=400&q=80',
    address: '42 Cyber City, Outer Ring Road, Bangalore, Karnataka - 560103',
    joinedDate: '2025-01-15'
  },
  {
    id: 'seller-2',
    userId: 'user-seller-2',
    storeName: 'Urban Trendz Apparel',
    email: 'contact@urbantrendz.in',
    phone: '+91 98200 44556',
    status: 'approved',
    rating: 4.6,
    totalSales: 92400,
    totalOrders: 35,
    description: 'Contemporary casual fashion and authentic handcrafted Indian ethnic wear.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=400&q=80',
    address: '108 Fashion Street, Bandra West, Mumbai, Maharashtra - 400050',
    joinedDate: '2025-02-10'
  },
  {
    id: 'seller-3',
    userId: 'user-seller-3',
    storeName: 'GreenHarvest Organics',
    email: 'seller@greenharvest.com',
    phone: '+91 94430 77889',
    status: 'approved',
    rating: 4.9,
    totalSales: 135000,
    totalOrders: 68,
    description: 'Direct-from-farm certified organic produce, raw honey, and cold-pressed pure oils.',
    image: 'https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?auto=format&fit=crop&w=400&q=80',
    address: '15 Agro Cluster, Salem Main Road, Coimbatore, Tamil Nadu - 641001',
    joinedDate: '2025-01-05'
  },
  {
    id: 'seller-4',
    userId: 'user-seller-4',
    storeName: 'Aura Beauty & Wellness',
    email: 'support@aurabeauty.com',
    phone: '+91 99110 33221',
    status: 'approved',
    rating: 4.7,
    totalSales: 64000,
    totalOrders: 28,
    description: 'Ayurvedic & dermatologically formulated skincare, botanical serums, and clean wellness.',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=400&q=80',
    address: '88 Connaught Place, New Delhi - 110001',
    joinedDate: '2025-03-01'
  },
  {
    id: 'seller-5',
    userId: 'user-seller-5',
    storeName: 'Artisan HomeCraft Living',
    email: 'hello@artisanhomecraft.com',
    phone: '+91 97760 99881',
    status: 'approved',
    rating: 4.8,
    totalSales: 88500,
    totalOrders: 24,
    description: 'Handcrafted ceramic dinnerware, cast-iron cookware, and sustainable home essentials.',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=400&q=80',
    address: '22 Heritage Lane, Jaipur, Rajasthan - 302001',
    joinedDate: '2025-02-20'
  }
];

export const PRODUCTS = [
  // --- ELECTRONICS ---
  {
    id: 'prod-elec-1',
    name: 'ApexBook Pro 15 - M3 Chip, 16GB RAM, 512GB SSD',
    category: 'Electronics',
    sellerId: 'seller-1',
    sellerName: 'Apex Tech Hub',
    price: 89999,
    originalPrice: 99999,
    discount: 10,
    stock: 15,
    rating: 4.9,
    numReviews: 28,
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Blazing fast processing power with a stunning 15.6" Retina display, studio-quality microphones, all-day 18-hour battery life, and ultra-quiet cooling.',
    specifications: {
      'Processor': 'Octa-Core High Performance M3 Chip',
      'RAM': '16GB Unified High-Speed Memory',
      'Storage': '512GB NVMe Ultra SSD',
      'Display': '15.6 inch 3K Liquid Retina (500 nits)',
      'Battery': 'Up to 18 hours video playback',
      'Weight': '1.38 kg',
      'Warranty': '1 Year International Warranty'
    },
    isFeatured: true,
    isTrending: true,
    isNewArrival: false,
    tags: ['laptop', 'computer', 'programming', 'apple', 'm3', 'workstation']
  },
  {
    id: 'prod-elec-2',
    name: 'Apex SonicPulse Active Noise-Cancelling Headphones',
    category: 'Electronics',
    sellerId: 'seller-1',
    sellerName: 'Apex Tech Hub',
    price: 6499,
    originalPrice: 9999,
    discount: 35,
    stock: 40,
    rating: 4.7,
    numReviews: 45,
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Industry-leading 40dB active noise cancellation with 40mm titanium diaphragm drivers, 50-hour playtime, fast USB-C charge, and ultra-plush memory foam ear cups.',
    specifications: {
      'ANC Depth': 'Hybrid 40dB Noise Cancellation',
      'Battery Life': '50 Hours (ANC On)',
      'Bluetooth': 'Bluetooth 5.3 with multipoint connection',
      'Driver Size': '40mm Titanium composite',
      'Fast Charge': '10 mins gives 5 hours playtime',
      'Warranty': '1 Year Replacement Warranty'
    },
    isFeatured: true,
    isTrending: true,
    isNewArrival: true,
    tags: ['headphones', 'anc', 'audio', 'music', 'wireless', 'bluetooth']
  },
  {
    id: 'prod-elec-3',
    name: 'SmartFit Titan Smartwatch with AMOLED Display & Bluetooth Calling',
    category: 'Electronics',
    sellerId: 'seller-1',
    sellerName: 'Apex Tech Hub',
    price: 2999,
    originalPrice: 5999,
    discount: 50,
    stock: 25,
    rating: 4.5,
    numReviews: 62,
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80'
    ],
    description: '1.96-inch curved AMOLED display with 1000 nits brightness, 120+ sports modes, 24/7 heart rate & SpO2 monitor, AI voice assistant, and IP68 waterproof rating.',
    specifications: {
      'Display': '1.96" Always-On AMOLED (410x502)',
      'Battery': 'Up to 10 days standard use',
      'Water Resistance': 'IP68 Swim-proof',
      'Sensors': 'Optical Heart Rate, SpO2, Sleep Tracker',
      'Calling': 'Built-in Speaker & Mic HD BT Calling'
    },
    isFeatured: false,
    isTrending: true,
    isNewArrival: true,
    tags: ['smartwatch', 'fitness', 'amoled', 'wearable']
  },
  {
    id: 'prod-elec-4',
    name: 'UltraVision 4K 27" IPS Ergonomic Creator Monitor',
    category: 'Electronics',
    sellerId: 'seller-1',
    sellerName: 'Apex Tech Hub',
    price: 24999,
    originalPrice: 32999,
    discount: 24,
    stock: 12,
    rating: 4.8,
    numReviews: 19,
    images: [
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Crisp 4K UHD IPS panel with 99% sRGB color gamut, USB-C 65W power delivery, HDR10, and 4-way height adjustable swivel stand.',
    specifications: {
      'Resolution': '3840 x 2160 UHD @ 75Hz',
      'Color Accuracy': '99% sRGB / 95% DCI-P3 Delta E < 2',
      'Ports': 'USB-C (65W PD), 2x HDMI 2.0, 1x DP 1.4',
      'Stand': 'Height, Pivot, Swivel & Tilt Adjustable'
    },
    isFeatured: false,
    isTrending: false,
    isNewArrival: true,
    tags: ['monitor', '4k', 'display', 'creator', 'coding']
  },

  // --- FASHION ---
  {
    id: 'prod-fash-1',
    name: 'Urban Luxe Classic Vegan Leather Bomber Jacket',
    category: 'Fashion',
    sellerId: 'seller-2',
    sellerName: 'Urban Trendz Apparel',
    price: 3499,
    originalPrice: 6999,
    discount: 50,
    stock: 30,
    rating: 4.7,
    numReviews: 38,
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Crafted from premium water-resistant vegan leather with diamond-quilted warm interior lining, ribbed cuffs and collar, and heavy-duty brass YKK zippers.',
    specifications: {
      'Material': 'High-Grade PU Vegan Leather',
      'Lining': '100% Polyester Quilted Thermal Lining',
      'Fit': 'Regular Fit',
      'Care Instructions': 'Wipe clean with damp cloth'
    },
    isFeatured: true,
    isTrending: true,
    isNewArrival: false,
    tags: ['jacket', 'leather', 'bomber', 'menswear', 'winter']
  },
  {
    id: 'prod-fash-2',
    name: 'Royal Chanderi Silk Embroidered Anarkali Kurta Set',
    category: 'Fashion',
    sellerId: 'seller-2',
    sellerName: 'Urban Trendz Apparel',
    price: 4299,
    originalPrice: 7499,
    discount: 42,
    stock: 18,
    rating: 4.9,
    numReviews: 22,
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Opulent Chanderi silk kurta with intricate gold zari handwork, accompanied by matching palazzo pants and a sheer organza dupatta with scalloped borders.',
    specifications: {
      'Fabric': 'Pure Chanderi Silk with Cotton Inner',
      'Work': 'Zari & Resham thread hand embroidery',
      'Set Includes': '1 Kurta, 1 Palazzo, 1 Organza Dupatta',
      'Wash Care': 'Dry Clean Recommended'
    },
    isFeatured: true,
    isTrending: false,
    isNewArrival: true,
    tags: ['kurta', 'ethnic', 'silk', 'womenswear', 'festive']
  },
  {
    id: 'prod-fash-3',
    name: 'AeroStride Pro Ultra-Lightweight Breathable Running Shoes',
    category: 'Fashion',
    sellerId: 'seller-2',
    sellerName: 'Urban Trendz Apparel',
    price: 2199,
    originalPrice: 3999,
    discount: 45,
    stock: 50,
    rating: 4.6,
    numReviews: 74,
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Engineered fly-knit mesh upper with high-rebound EVA cushioning midsole, responsive carbon-rubber outsole, and ortholite anti-odor insoles.',
    specifications: {
      'Upper': 'Seamless Engineered Jacquard Mesh',
      'Sole': 'Responsive EVA Foam & Rubber Grip',
      'Weight': '220 grams per shoe',
      'Closure': 'Lace-Up with padded heel collar'
    },
    isFeatured: false,
    isTrending: true,
    isNewArrival: false,
    tags: ['shoes', 'sneakers', 'running', 'footwear', 'sports']
  },

  // --- HOME & KITCHEN ---
  {
    id: 'prod-home-1',
    name: 'CrispAir Digital Touch Smart Air Fryer 5.5L',
    category: 'Home & Kitchen',
    sellerId: 'seller-5',
    sellerName: 'Artisan HomeCraft Living',
    price: 4999,
    originalPrice: 8999,
    discount: 44,
    stock: 22,
    rating: 4.8,
    numReviews: 53,
    images: [
      'https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Enjoy 90% less oil cooking with 360-degree rapid air vortex technology, 8 one-touch preset menus, non-stick dishwasher-safe basket, and temperature control up to 200°C.',
    specifications: {
      'Capacity': '5.5 Litres Family Size',
      'Power': '1500 Watts High Efficiency',
      'Presets': 'Fries, Chicken, Fish, Baking, Reheat, Roast',
      'Safety': 'Auto shut-off & Overheat protection'
    },
    isFeatured: true,
    isTrending: true,
    isNewArrival: false,
    tags: ['airfryer', 'kitchen', 'appliance', 'cooking', 'healthy']
  },
  {
    id: 'prod-home-2',
    name: 'Handmade Stoneware Ceramic 16-Piece Dinner Set',
    category: 'Home & Kitchen',
    sellerId: 'seller-5',
    sellerName: 'Artisan HomeCraft Living',
    price: 3799,
    originalPrice: 5999,
    discount: 36,
    stock: 14,
    rating: 4.9,
    numReviews: 31,
    images: [
      'https://images.unsplash.com/photo-1614735241165-6756e1df61ab?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Artisan hand-thrown stoneware pottery dinner set featuring matte earthy glazes. Microwave, oven, and dishwasher safe with scratch-resistant surface.',
    specifications: {
      'Pieces': '4 Dinner Plates, 4 Quarter Plates, 4 Bowls, 4 Mugs',
      'Material': '100% Natural Stoneware Clay (Lead-free)',
      'Finish': 'Artisanal Speckled Matte Glaze',
      'Safe For': 'Microwave, Oven, Dishwasher'
    },
    isFeatured: false,
    isTrending: false,
    isNewArrival: true,
    tags: ['dinnerware', 'ceramics', 'plates', 'kitchen', 'handmade']
  },
  {
    id: 'prod-home-3',
    name: 'Pre-Seasoned Heavy Duty Cast Iron Dutch Oven Pot (4.5L)',
    category: 'Home & Kitchen',
    sellerId: 'seller-5',
    sellerName: 'Artisan HomeCraft Living',
    price: 2899,
    originalPrice: 4499,
    discount: 35,
    stock: 20,
    rating: 4.8,
    numReviews: 29,
    images: [
      'https://images.unsplash.com/photo-1544033527-b192daee1f5b?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Heirloom-quality pure cast iron Dutch oven with tight-fitting lid, dual loop handles, and naturally non-stick organic flaxseed oil seasoning.',
    specifications: {
      'Material': '100% Pure Virgin Cast Iron',
      'Capacity': '4.5 Litres',
      'Heat Tolerance': 'Oven safe up to 300°C',
      'Compatibility': 'Gas, Induction, Oven, Campfire'
    },
    isFeatured: false,
    isTrending: true,
    isNewArrival: false,
    tags: ['castiron', 'cookware', 'dutchoven', 'pot', 'kitchen']
  },

  // --- GROCERY ---
  {
    id: 'prod-groc-1',
    name: 'GreenHarvest Royal Himalayan Aged Organic Basmati Rice (5kg)',
    category: 'Grocery',
    sellerId: 'seller-3',
    sellerName: 'GreenHarvest Organics',
    price: 649,
    originalPrice: 850,
    discount: 23,
    stock: 100,
    rating: 4.9,
    numReviews: 89,
    images: [
      'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Aged for 2 years in Himalayan foothills. Extra-long pearl grains that elongate up to 2.5x upon cooking with sweet natural aroma and zero pesticides.',
    specifications: {
      'Weight': '5 kg Bag',
      'Aging': '2 Years Naturally Aged',
      'Certification': 'USDA Organic & India Organic Certified',
      'Origin': 'Dehradun Valley, Uttarakhand'
    },
    isFeatured: true,
    isTrending: true,
    isNewArrival: false,
    tags: ['rice', 'basmati', 'organic', 'grocery', 'food']
  },
  {
    id: 'prod-groc-2',
    name: 'Pure Cold Pressed Wood-Chekku Extra Virgin Mustard Oil (1 Litre)',
    category: 'Grocery',
    sellerId: 'seller-3',
    sellerName: 'GreenHarvest Organics',
    price: 280,
    originalPrice: 350,
    discount: 20,
    stock: 80,
    rating: 4.8,
    numReviews: 44,
    images: [
      'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Extracted using traditional wooden expeller (Kachi Ghani) below 40°C to preserve natural antioxidants, pungent aroma, and heart-healthy Omega-3 fatty acids.',
    specifications: {
      'Volume': '1 Litre Glass Bottle',
      'Extraction Method': 'Traditional Wood Chekku Cold Pressed',
      'Purity': '100% Raw Unrefined Single-Origin',
      'Nutrients': 'Rich in Omega-3, Omega-6, Vitamin E'
    },
    isFeatured: false,
    isTrending: false,
    isNewArrival: true,
    tags: ['oil', 'mustard', 'coldpressed', 'healthy', 'organic']
  },
  {
    id: 'prod-groc-3',
    name: 'Premium California Jumbo Roasted Salted Almonds (500g)',
    category: 'Grocery',
    sellerId: 'seller-3',
    sellerName: 'GreenHarvest Organics',
    price: 499,
    originalPrice: 750,
    discount: 33,
    stock: 65,
    rating: 4.7,
    numReviews: 57,
    images: [
      'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Crispy, slow-roasted jumbo California almonds lightly dusted with Himalayan pink rock salt. Packed in vacuum-sealed nitrogen pouches for peak crunch.',
    specifications: {
      'Net Weight': '500 grams Resealable Pouch',
      'Grade': 'Jumbo Nonpareil Supreme',
      'Nutritional Value': 'High protein (21g/100g), Dietary fiber',
      'Shelf Life': '9 Months from packaging'
    },
    isFeatured: false,
    isTrending: true,
    isNewArrival: false,
    tags: ['dryfruits', 'almonds', 'nuts', 'snack', 'protein']
  },

  // --- BEAUTY ---
  {
    id: 'prod-beau-1',
    name: 'Aura Radiance 20% Vitamin C + Ferulic Brightening Face Serum (30ml)',
    category: 'Beauty',
    sellerId: 'seller-4',
    sellerName: 'Aura Beauty & Wellness',
    price: 899,
    originalPrice: 1499,
    discount: 40,
    stock: 45,
    rating: 4.8,
    numReviews: 76,
    images: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1608248597359-216c879d0bfd?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Potent stable L-Ascorbic Acid formula enriched with 1% Pure Ferulic Acid and Hyaluronic Acid for targeting dark spots, sun damage, and dull skin.',
    specifications: {
      'Active Ingredients': '20% Ethyl Ascorbic Acid, Ferulic Acid, HA',
      'Skin Type': 'All skin types, Non-comedogenic',
      'Free From': 'Parabens, Sulfates, Artificial Fragrance',
      'Volume': '30ml UV-Protected Amber Dropper Bottle'
    },
    isFeatured: true,
    isTrending: true,
    isNewArrival: false,
    tags: ['serum', 'skincare', 'vitaminc', 'glow', 'beauty']
  },
  {
    id: 'prod-beau-2',
    name: 'Aura Pure Botanical Ayurvedic Bhringraj & Onion Hair Oil (200ml)',
    category: 'Beauty',
    sellerId: 'seller-4',
    sellerName: 'Aura Beauty & Wellness',
    price: 499,
    originalPrice: 799,
    discount: 37,
    stock: 60,
    rating: 4.7,
    numReviews: 51,
    images: [
      'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Traditional Kshirpak-infused herbal oil concocted with 18 vital herbs including Bhringraj, Red Onion extract, Brahmi, and Amla for hair fall control and root strengthening.',
    specifications: {
      'Ingredients': 'Red Onion Bulb, Bhringraj, Brahmi, Sesame & Coconut base',
      'Volume': '200ml with built-in root applicator comb',
      'Benefits': 'Promotes hair density, reduces dandruff and breakage'
    },
    isFeatured: false,
    isTrending: false,
    isNewArrival: true,
    tags: ['hairoil', 'ayurveda', 'haircare', 'onionoil', 'herbal']
  },

  // --- BOOKS ---
  {
    id: 'prod-book-1',
    name: 'Atomic Habits: Tiny Changes, Remarkable Results (Hardcover)',
    category: 'Books',
    sellerId: 'seller-1',
    sellerName: 'Apex Tech Hub',
    price: 549,
    originalPrice: 799,
    discount: 31,
    stock: 80,
    rating: 4.9,
    numReviews: 120,
    images: [
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'The revolutionary #1 New York Times bestseller by James Clear providing a proven framework for improving every day, breaking bad habits, and mastering tiny behaviors.',
    specifications: {
      'Author': 'James Clear',
      'Format': 'Deluxe Collector Hardcover',
      'Pages': '320 pages',
      'Publisher': 'Penguin Random House',
      'Language': 'English'
    },
    isFeatured: true,
    isTrending: true,
    isNewArrival: false,
    tags: ['book', 'selfhelp', 'productivity', 'habits', 'reading']
  },
  {
    id: 'prod-book-2',
    name: 'The Psychology of Money: Timeless Lessons on Wealth (Paperback)',
    category: 'Books',
    sellerId: 'seller-1',
    sellerName: 'Apex Tech Hub',
    price: 349,
    originalPrice: 499,
    discount: 30,
    stock: 65,
    rating: 4.8,
    numReviews: 95,
    images: [
      'https://images.unsplash.com/photo-1592496431122-2349e0fbc666?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Morgan Housel shares 19 short stories exploring the strange ways people think about money and teaches you how to make better sense of one of life’s most important topics.',
    specifications: {
      'Author': 'Morgan Housel',
      'Format': 'Paperback',
      'Pages': '256 pages',
      'Publisher': 'Harriman House',
      'Language': 'English'
    },
    isFeatured: false,
    isTrending: true,
    isNewArrival: false,
    tags: ['book', 'finance', 'investing', 'psychology', 'reading']
  },

  // --- SPORTS ---
  {
    id: 'prod-sport-1',
    name: 'FlexiFit Non-Slip Eco TPE 6mm Alignment Yoga Mat',
    category: 'Sports',
    sellerId: 'seller-2',
    sellerName: 'Urban Trendz Apparel',
    price: 999,
    originalPrice: 1999,
    discount: 50,
    stock: 40,
    rating: 4.7,
    numReviews: 38,
    images: [
      'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Dual-sided textured grip yoga mat made from 100% recyclable, non-toxic TPE with laser-engraved body alignment guidelines and carrying strap.',
    specifications: {
      'Dimensions': '183cm x 61cm x 6mm thick',
      'Material': 'High-Density Eco TPE (Latex & PVC Free)',
      'Accessories': 'Includes carry strap & breathable bag'
    },
    isFeatured: false,
    isTrending: true,
    isNewArrival: true,
    tags: ['yoga', 'fitness', 'exercise', 'mat', 'gym']
  },
  {
    id: 'prod-sport-2',
    name: 'TitanForce Adjustable Quick-Select Dumbbell (2.5kg - 24kg)',
    category: 'Sports',
    sellerId: 'seller-1',
    sellerName: 'Apex Tech Hub',
    price: 8499,
    originalPrice: 12999,
    discount: 35,
    stock: 10,
    rating: 4.9,
    numReviews: 18,
    images: [
      'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Replace 15 pairs of traditional weights with one sleek dial-based adjustable dumbbell. Features knurled steel handle and silent thermoplastic coated steel plates.',
    specifications: {
      'Weight Range': '2.5 kg to 24 kg per dumbbell (15 weight increments)',
      'Mechanism': 'Instant Turn-Dial Selector',
      'Plates': 'Steel encased in durable quiet molding',
      'Base': 'Includes heavy-duty fitted storage dock'
    },
    isFeatured: true,
    isTrending: false,
    isNewArrival: false,
    tags: ['dumbbell', 'weights', 'homegym', 'fitness', 'strength']
  },

  // --- ACCESSORIES ---
  {
    id: 'prod-acc-1',
    name: 'Heritage Full-Grain Handcrafted Leather Bi-Fold RFID Wallet',
    category: 'Accessories',
    sellerId: 'seller-2',
    sellerName: 'Urban Trendz Apparel',
    price: 1199,
    originalPrice: 2499,
    discount: 52,
    stock: 45,
    rating: 4.8,
    numReviews: 42,
    images: [
      'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Hand-stitched from vegetable-tanned genuine cowhide leather with military-grade RFID blocking technology to protect your cards against digital theft.',
    specifications: {
      'Material': '100% Full-Grain Vegetable Tanned Leather',
      'Capacity': '8 Card Slots, 2 Cash Compartments, 1 ID Window',
      'Security': 'Built-in 13.56 MHz RFID Shielding',
      'Warranty': '2 Years Quality Guarantee'
    },
    isFeatured: false,
    isTrending: true,
    isNewArrival: false,
    tags: ['wallet', 'leather', 'rfid', 'accessories', 'gift']
  },
  {
    id: 'prod-acc-2',
    name: 'SolRay Polarized Classic Aviator UV400 Sunglasses',
    category: 'Accessories',
    sellerId: 'seller-2',
    sellerName: 'Urban Trendz Apparel',
    price: 1499,
    originalPrice: 2999,
    discount: 50,
    stock: 35,
    rating: 4.6,
    numReviews: 31,
    images: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Ultra-lightweight titanium alloy frame with scratch-resistant TAC polarized lenses providing 100% UV400 protection against UVA/UVB rays.',
    specifications: {
      'Lens Type': 'TAC 9-Layer Polarized Filter (UV400)',
      'Frame': 'Aerospace Grade Stainless Steel & Titanium',
      'Hinge': 'Spring-loaded flexible temples',
      'Case': 'Includes hard leather case & microfiber cloth'
    },
    isFeatured: false,
    isTrending: false,
    isNewArrival: true,
    tags: ['sunglasses', 'aviator', 'polarized', 'eyewear', 'fashion']
  },

  // --- AGRICULTURE / LOCAL PRODUCTS ---
  {
    id: 'prod-agri-1',
    name: 'Sundarbans Raw Unfiltered Wild Forest Honey (500g Glass Jar)',
    category: 'Agriculture / Local Products',
    sellerId: 'seller-3',
    sellerName: 'GreenHarvest Organics',
    price: 599,
    originalPrice: 899,
    discount: 33,
    stock: 55,
    rating: 4.9,
    numReviews: 83,
    images: [
      'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Ethically sourced by local tribal beekeepers from wild mangrove flora in the Sundarbans. 100% unheated, unprocessed raw nectar loaded with active pollen enzymes.',
    specifications: {
      'Source': 'Sundarbans Mangrove Deep Forest',
      'Processing': 'Cold-strained unfiltered raw honey',
      'Purity': 'No sugar syrups, zero antibiotics, NMR tested',
      'Packaging': '500g Food-grade Glass Jar'
    },
    isFeatured: true,
    isTrending: true,
    isNewArrival: false,
    tags: ['honey', 'rawhoney', 'organic', 'sundarbans', 'forest', 'local']
  },
  {
    id: 'prod-agri-2',
    name: 'Authentic Handloom Pure Pochampally Ikat Cotton Saree',
    category: 'Agriculture / Local Products',
    sellerId: 'seller-5',
    sellerName: 'Artisan HomeCraft Living',
    price: 3899,
    originalPrice: 5500,
    discount: 29,
    stock: 8,
    rating: 4.9,
    numReviews: 17,
    images: [
      'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Handwoven by master weavers of Telangana using traditional tie-dye resist techniques with organic plant dyes and pure 80-count combed cotton yarn.',
    specifications: {
      'Origin': 'Pochampally GI Tag Certified Village',
      'Craft': 'Traditional Geometric Ikat Double Weave',
      'Length': '6.2 Meters (including blouse piece)',
      'Weave Count': '80s Combed Natural Cotton'
    },
    isFeatured: true,
    isTrending: false,
    isNewArrival: true,
    tags: ['handloom', 'saree', 'ikat', 'cotton', 'traditional', 'local']
  },
  {
    id: 'prod-agri-3',
    name: 'Wayanad Heirloom Malabar Black Peppercorns (250g)',
    category: 'Agriculture / Local Products',
    sellerId: 'seller-3',
    sellerName: 'GreenHarvest Organics',
    price: 320,
    originalPrice: 450,
    discount: 29,
    stock: 70,
    rating: 4.8,
    numReviews: 29,
    images: [
      'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'High-piperine whole black peppercorns shade-grown in rainforest bio-reserves of Wayanad, Kerala. Intense floral aroma and robust warmth.',
    specifications: {
      'Variety': 'Panniyur-1 High Piperine Cultivar',
      'Grade': 'TGSEB (Tellicherry Garbled Special Extra Bold)',
      'Origin': 'Wayanad, Kerala',
      'Weight': '250g Airtight Tin Container'
    },
    isFeatured: false,
    isTrending: false,
    isNewArrival: true,
    tags: ['spices', 'blackpepper', 'malabar', 'kerala', 'organic']
  }
];

export const DEMO_USERS = [
  {
    id: 'user-admin-1',
    name: 'MDC Platform Administrator',
    email: 'admin@mdc.com',
    role: 'admin',
    phone: '+91 99999 00000',
    address: 'MDC Headquarters, Innovation Boulevard, Bengaluru, Karnataka - 560001',
    createdAt: '2025-01-01'
  },
  {
    id: 'user-seller-1',
    name: 'Apex Tech Solutions',
    email: 'seller@apextech.com',
    role: 'seller',
    phone: '+91 98450 11223',
    storeName: 'Apex Tech Hub',
    sellerId: 'seller-1',
    createdAt: '2025-01-15'
  },
  {
    id: 'user-seller-3',
    name: 'Green Harvest Farms',
    email: 'seller@greenharvest.com',
    role: 'seller',
    phone: '+91 94430 77889',
    storeName: 'GreenHarvest Organics',
    sellerId: 'seller-3',
    createdAt: '2025-01-05'
  },
  {
    id: 'user-customer-1',
    name: 'Rahul Sharma',
    email: 'customer@gmail.com',
    role: 'customer',
    phone: '+91 98765 43210',
    address: 'Flat 402, Sunshine Heights, Koramangala 5th Block, Bengaluru, Karnataka - 560095',
    savedAddresses: [
      {
        id: 'addr-1',
        name: 'Rahul Sharma (Home)',
        phone: '+91 98765 43210',
        street: 'Flat 402, Sunshine Heights, Koramangala 5th Block',
        city: 'Bengaluru',
        state: 'Karnataka',
        zip: '560095',
        isDefault: true
      },
      {
        id: 'addr-2',
        name: 'Rahul Sharma (Office)',
        phone: '+91 98765 43210',
        street: 'Tech Park Tower B, 3rd Floor, Outer Ring Road, Bellandur',
        city: 'Bengaluru',
        state: 'Karnataka',
        zip: '560103',
        isDefault: false
      }
    ],
    createdAt: '2025-02-01'
  }
];

export const DEMO_ORDERS = [
  {
    id: 'MDC-ORD-98214',
    userId: 'user-customer-1',
    customerName: 'Rahul Sharma',
    customerEmail: 'customer@gmail.com',
    customerPhone: '+91 98765 43210',
    items: [
      {
        productId: 'prod-elec-2',
        name: 'Apex SonicPulse Active Noise-Cancelling Headphones',
        price: 6499,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80',
        sellerId: 'seller-1'
      },
      {
        productId: 'prod-book-1',
        name: 'Atomic Habits: Tiny Changes, Remarkable Results (Hardcover)',
        price: 549,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=80',
        sellerId: 'seller-1'
      }
    ],
    subtotal: 7048,
    discount: 705, // 10% coupon
    couponCode: 'MDC10',
    deliveryCharge: 0,
    total: 6343,
    paymentMethod: 'Razorpay (UPI / Card)',
    paymentId: 'pay_Mdc98214razor',
    paymentStatus: 'Paid',
    orderStatus: 'Shipped',
    timeline: [
      { status: 'Order Placed', timestamp: '2026-08-25 10:30 AM', completed: true, note: 'Order confirmed and verified.' },
      { status: 'Payment Confirmed', timestamp: '2026-08-25 10:32 AM', completed: true, note: 'Razorpay Txn: pay_Mdc98214razor' },
      { status: 'Processing', timestamp: '2026-08-25 03:45 PM', completed: true, note: 'Packed at Apex Tech Hub warehouse' },
      { status: 'Shipped', timestamp: '2026-08-26 11:20 AM', completed: true, note: 'Dispatched via BlueDart Express (AWB: BLU892187)' },
      { status: 'Out for Delivery', timestamp: 'Expected Aug 28, 2026', completed: false, note: 'Local courier hub transit' },
      { status: 'Delivered', timestamp: 'Expected Aug 28, 2026', completed: false, note: 'Doorstep handoff' }
    ],
    shippingAddress: {
      name: 'Rahul Sharma',
      phone: '+91 98765 43210',
      street: 'Flat 402, Sunshine Heights, Koramangala 5th Block',
      city: 'Bengaluru',
      state: 'Karnataka',
      zip: '560095'
    },
    createdAt: '2026-08-25T10:30:00.000Z'
  },
  {
    id: 'MDC-ORD-77190',
    userId: 'user-customer-1',
    customerName: 'Rahul Sharma',
    customerEmail: 'customer@gmail.com',
    customerPhone: '+91 98765 43210',
    items: [
      {
        productId: 'prod-agri-1',
        name: 'Sundarbans Raw Unfiltered Wild Forest Honey (500g Glass Jar)',
        price: 599,
        quantity: 2,
        image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=400&q=80',
        sellerId: 'seller-3'
      }
    ],
    subtotal: 1198,
    discount: 0,
    deliveryCharge: 50,
    total: 1248,
    paymentMethod: 'Razorpay (Net Banking)',
    paymentId: 'pay_Mdc77190razor',
    paymentStatus: 'Paid',
    orderStatus: 'Delivered',
    timeline: [
      { status: 'Order Placed', timestamp: '2026-08-20 02:15 PM', completed: true, note: 'Order created' },
      { status: 'Payment Confirmed', timestamp: '2026-08-20 02:16 PM', completed: true, note: 'Payment verified' },
      { status: 'Processing', timestamp: '2026-08-20 05:00 PM', completed: true, note: 'Packed at GreenHarvest Farm' },
      { status: 'Shipped', timestamp: '2026-08-21 09:30 AM', completed: true, note: 'Shipped with Delhivery' },
      { status: 'Out for Delivery', timestamp: '2026-08-22 08:45 AM', completed: true, note: 'Assigned to delivery executive' },
      { status: 'Delivered', timestamp: '2026-08-22 01:10 PM', completed: true, note: 'Package delivered to recipient' }
    ],
    shippingAddress: {
      name: 'Rahul Sharma',
      phone: '+91 98765 43210',
      street: 'Flat 402, Sunshine Heights, Koramangala 5th Block',
      city: 'Bengaluru',
      state: 'Karnataka',
      zip: '560095'
    },
    createdAt: '2026-08-20T14:15:00.000Z'
  }
];

export const COUPONS = [
  {
    code: 'MDC10',
    discountType: 'percentage',
    discountValue: 10,
    minOrderAmount: 500,
    maxDiscount: 1000,
    description: 'Get 10% instant discount on orders above ₹500',
    expiryDate: '2026-12-31'
  },
  {
    code: 'WELCOME500',
    discountType: 'fixed',
    discountValue: 500,
    minOrderAmount: 2000,
    maxDiscount: 500,
    description: 'Flat ₹500 OFF on your first purchase above ₹2,000',
    expiryDate: '2026-12-31'
  },
  {
    code: 'FREESHIP',
    discountType: 'shipping',
    discountValue: 100, // 100% of delivery fee
    minOrderAmount: 399,
    description: 'Free doorstep shipping on all orders above ₹399',
    expiryDate: '2026-12-31'
  },
  {
    code: 'FESTIVE20',
    discountType: 'percentage',
    discountValue: 20,
    minOrderAmount: 1500,
    maxDiscount: 2000,
    description: 'Festive mega deal: 20% OFF on all categories',
    expiryDate: '2026-10-30'
  }
];

export const REVIEWS = [
  {
    id: 'rev-1',
    productId: 'prod-elec-1',
    userId: 'user-cust-3',
    userName: 'Vikram Mehta',
    userRole: 'Verified Buyer',
    rating: 5,
    comment: 'The build quality and display resolution are unbelievable for programming and 4K editing. Battery easily lasts 15 hours on heavy use.',
    date: '2026-08-15'
  },
  {
    id: 'rev-2',
    productId: 'prod-elec-2',
    userId: 'user-cust-4',
    userName: 'Ananya Deshmukh',
    userRole: 'Verified Buyer',
    rating: 5,
    comment: 'Cuts out all AC and traffic noise in my home office. Super comfortable ear cushions and the microphone is crystal clear on Zoom calls.',
    date: '2026-08-18'
  },
  {
    id: 'rev-3',
    productId: 'prod-agri-1',
    userId: 'user-customer-1',
    userName: 'Rahul Sharma',
    userRole: 'Verified Buyer',
    rating: 5,
    comment: 'Authentic wild forest honey! You can genuinely taste the natural floral nectar richness. No artificial sweetness at all.',
    date: '2026-08-23'
  },
  {
    id: 'rev-4',
    productId: 'prod-groc-1',
    userId: 'user-cust-5',
    userName: 'Sunita Rao',
    userRole: 'Verified Buyer',
    rating: 5,
    comment: 'The fragrance fills the kitchen while cooking. The grains are extra long and do not break or stick together.',
    date: '2026-08-10'
  }
];
