export const categories = [
  {
    id: 1,
    name: "Women's & Girls' Fashion",
    slug: "womens-girls-fashion",
    icon: "👗",
    image: "https://images.unsplash.com/photo-1539008835279-43273e33059d?q=80&w=400&auto=format&fit=crop",
    badge: "hot",
    subcategories: [
      { name: "Traditional Wear", slug: "traditional-wear" },
      { name: "Muslim Wear", slug: "muslim-wear" },
      { name: "Western Wear", slug: "western-wear" },
      { name: "Innerwear", slug: "innerwear" },
      { name: "Shoes", slug: "shoes" },
      { 
        name: "Bags", 
        slug: "bags",
        items: [
          { name: "Laptop Bags & Cases", slug: "laptop-bags-cases" },
          { name: "Luggage", slug: "luggage" },
          { name: "Travel Bags", slug: "travel-bags" },
          { name: "Men's Bags", slug: "mens-bags" },
          { name: "Women's Bags", slug: "womens-bags" },
        ]
      },
      { 
        name: "Watches", 
        slug: "watches",
        items: [
          { name: "Men's Watches", slug: "mens-watches" },
          { name: "Women's Watches", slug: "womens-watches" },
          { name: "Kids Watches", slug: "kids-watches" },
        ]
      },
      { 
        name: "Sunglasses & Eyewear", 
        slug: "sunglasses-eyewear",
        items: [
          { name: "Sunglasses", slug: "sunglasses" },
          { name: "Eyewear", slug: "eyewear" },
        ]
      },
      { 
        name: "Jewellery", 
        slug: "jewellery",
        items: [
          { name: "Women's Jewellery", slug: "womens-jewellery" },
          { name: "Men's Jewellery", slug: "mens-jewellery" },
        ]
      },
      { name: "Accessories", slug: "accessories" },
    ],
    brands: ["DullyMart", "Luxury Fashion", "Traditional Co", "Western Style"],
  },
  {
    id: 2,
    name: "Health & Beauty",
    slug: "health-beauty",
    icon: "💄",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?q=80&w=400&auto=format&fit=crop",
    badge: "hot",
    subcategories: [
      { name: "Skin Care", slug: "skin-care" },
      { name: "Hair Care", slug: "hair-care" },
      { name: "Makeup", slug: "makeup" },
      { name: "Fragrances", slug: "fragrances" },
      { name: "Beauty Tools", slug: "beauty-tools" },
      { name: "Bath & Body", slug: "bath-body" },
      { name: "Personal Care", slug: "personal-care" },
      { name: "Men's Care", slug: "mens-care" },
      { name: "Sexual Wellness", slug: "sexual-wellness" },
    ],
    brands: ["L'Oreal", "Nivea", "The Ordinary", "Fenty Beauty"],
  },
  {
    id: 3,
    name: "Watches, Bags & Jewellery",
    slug: "watches-bags-jewellery",
    icon: "👜",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=400&auto=format&fit=crop",
    badge: "hot",
    subcategories: [
      { 
        name: "Kids Bags", 
        slug: "kids-bags",
        items: [
          { name: "Laptop Bags & Cases", slug: "laptop-bags-cases" },
          { name: "Luggage", slug: "luggage" },
          { name: "Travel Bags", slug: "travel-bags" },
          { name: "Men's Bags", slug: "mens-bags" },
          { name: "Women's Bags", slug: "womens-bags" },
        ]
      },
      { 
        name: "Watches", 
        slug: "watches",
        items: [
          { name: "Men's Watches", slug: "mens-watches" },
          { name: "Women's Watches", slug: "womens-watches" },
          { name: "Kids Watches", slug: "kids-watches" },
        ]
      },
      { 
        name: "Sunglasses", 
        slug: "sunglasses",
        items: [
          { name: "Sunglasses", slug: "sunglasses" },
          { name: "Eyewear", slug: "eyewear" },
        ]
      },
      { 
        name: "Jewellery", 
        slug: "jewellery",
        items: [
          { name: "Women's Jewellery", slug: "womens-jewellery" },
          { name: "Men's Jewellery", slug: "mens-jewellery" },
        ]
      },
      { name: "Accessories", slug: "accessories" },
    ],
    brands: ["Rolex", "Gucci", "Tiffany", "Casio"],
  },
  {
    id: 4,
    name: "Men's & Boys' Fashion",
    slug: "mens-fashion",
    icon: "👕",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=400&auto=format&fit=crop",
    badge: "new",
    subcategories: [
      { name: "Clothing", slug: "clothing" },
      { name: "Shoes", slug: "shoes" },
      { name: "Muslim Wear", slug: "muslim-wear" },
      { name: "Accessories", slug: "accessories" },
    ],
    brands: ["Nike", "Adidas", "Levi's", "Puma"],
  },
  {
    id: 5,
    name: "Mother & Baby",
    slug: "mother-baby",
    icon: "👶",
    image: "https://images.unsplash.com/photo-1519689689293-376092147391?q=80&w=400&auto=format&fit=crop",
    badge: "hot",
    subcategories: [
      { name: "Diapering & Potty", slug: "diapering-potty" },
      { name: "Feeding", slug: "feeding" },
      { name: "Baby Personal Care", slug: "baby-personal-care" },
      { name: "Baby Gear", slug: "baby-gear" },
      { name: "Nursery", slug: "nursery" },
      { name: "Maternity Care", slug: "maternity-care" },
      { name: "Baby Care & Gifts", slug: "baby-care-gifts" },
      { name: "Kids Toys", slug: "kids-toys" },
      { name: "Baby & Toddler Toys", slug: "baby-toddler-toys" },
      { name: "Remote Control & Vehicles", slug: "remote-control-vehicles" },
      { name: "Sports & Outdoor Play", slug: "sports-outdoor" },
      { name: "Traditional Games", slug: "traditional-games" },
    ],
    brands: ["Pampers", "Huggies", "Johnson's", "LEGO"],
  },
  {
    id: 6,
    name: "Electronics Device",
    slug: "electronics-device",
    icon: "📱",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=400&auto=format&fit=crop",
    badge: "hot",
    subcategories: [
      { name: "Smartphones", slug: "smartphones" },
      { name: "Feature Phone", slug: "feature-phone" },
      { name: "Tablets", slug: "tablets" },
      { name: "Cameras", slug: "cameras" },
      { name: "Mobile Accessories", slug: "mobile-accessories" },
      { name: "Projectors", slug: "projectors" },
      { name: "Gaming Console", slug: "gaming-console" },
      { name: "Audio", slug: "audio" },
      { name: "Wearable", slug: "wearable" },
      { name: "Laptops", slug: "laptops" },
      { name: "Desktops", slug: "desktops" },
      { name: "Daraz Like New", slug: "daraz-like-new" },
    ],
    brands: ["Apple", "Samsung", "Sony", "Dell"],
  },
  {
    id: 7,
    name: "TV & Home Appliances",
    slug: "tv-home-appliances",
    icon: "📺",
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?q=80&w=400&auto=format&fit=crop",
    badge: "new",
    subcategories: [
      { name: "Television", slug: "television" },
      { name: "Home Audio", slug: "home-audio" },
      { name: "TV & Video Device", slug: "tv-video-device" },
      { name: "Cooling & Heating", slug: "cooling-heating" },
      { name: "Kitchen Appliances", slug: "kitchen-appliances" },
      { name: "Refrigerators", slug: "refrigerators" },
      { name: "Washing Machines", slug: "washing-machines" },
      { name: "Microwaves", slug: "microwaves" },
      { name: "Air Conditioners", slug: "air-conditioners" },
      { name: "Fans", slug: "fans" },
      { name: "Small Appliances", slug: "small-appliances" },
      { name: "Water Purifiers", slug: "water-purifiers" },
    ],
    brands: ["LG", "Samsung", "Philips", "Panasonic"],
  },
  {
    id: 8,
    name: "Electronic Accessories",
    slug: "electronic-accessories",
    icon: "🔌",
    image: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?q=80&w=400&auto=format&fit=crop",
    badge: "hot",
    subcategories: [
      { name: "Gadgets", slug: "gadgets" },
      { name: "Computer Accessories", slug: "computer-accessories" },
      { name: "Storage", slug: "storage" },
      { name: "Printer", slug: "printer" },
      { name: "Computer Components", slug: "computer-components" },
      { name: "Network Components", slug: "network-components" },
      { name: "Software", slug: "software" },
      { name: "Camera Accessories", slug: "camera-accessories" },
    ],
    brands: ["Logitech", "HP", "Asus", "Canon"],
  },
  {
    id: 9,
    name: "Groceries & Pets",
    slug: "groceries-pets",
    icon: "🛒",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=400&auto=format&fit=crop",
    badge: "hot",
    subcategories: [
      { name: "Fruits, Meat & Frozen", slug: "fruits-meat-frozen" },
      { name: "Breakfast", slug: "breakfast" },
      { name: "Cooking Ingredients", slug: "cooking-ingredients" },
      { name: "Snacks & Beverages", slug: "snacks-beverages" },
      { name: "Dairy & Eggs", slug: "dairy-eggs" },
      { name: "Herbs, Spices & Sauces", slug: "herbs-spices-sauces" },
      { name: "Chocolates & Candy", slug: "chocolates-candy" },
      { name: "Laundry & Household", slug: "laundry-household" },
      { name: "Vape & Accessories", slug: "vape-accessories" },
    ],
    brands: ["Nestle", "Kraft", "Unilever", "P&G"],
  },
  {
    id: 10,
    name: "Home & Lifestyle",
    slug: "home-lifestyle",
    icon: "🏠",
    image: "https://images.unsplash.com/photo-1513519247388-4e282660ae8b?q=80&w=400&auto=format&fit=crop",
    badge: "new",
    subcategories: [
      { name: "Bath", slug: "bath" },
      { name: "Bedding", slug: "bedding" },
      { name: "Furniture", slug: "furniture" },
      { name: "Cleaning", slug: "cleaning" },
      { name: "Laundry", slug: "laundry" },
      { name: "Bakeware", slug: "bakeware" },
      { name: "Coffee & Tea", slug: "coffee-tea" },
      { name: "Cookware", slug: "cookware" },
      { name: "Tools, DIY & Outdoor", slug: "tools-diy-outdoor" },
      { name: "Stationery & Craft", slug: "stationery-craft" },
      { name: "Media & Music", slug: "media-music" },
      { name: "Books", slug: "books" },
    ],
    brands: ["IKEA", "Home Depot", "Muji", "Stanley"],
  },
  {
    id: 11,
    name: "Sports & Outdoors",
    slug: "sports-outdoors",
    icon: "⚽",
    image: "https://images.unsplash.com/photo-1461896704075-8715527f6887?q=80&w=400&auto=format&fit=crop",
    badge: "hot",
    subcategories: [
      { 
        name: "Exercise & Fitness", 
        slug: "exercise-fitness",
        items: [
          { name: "Treadmills", slug: "treadmills" },
          { name: "Exercise Bikes", slug: "exercise-bikes" },
          { name: "Dumbbells", slug: "dumbbells" },
          { name: "Cycling", slug: "cycling" },
          { name: "Boxing & Martial Arts", slug: "boxing-martial-arts" },
          { name: "Shoes & Clothing", slug: "shoes-clothing" },
        ]
      },
      { 
        name: "Outdoor Recreation", 
        slug: "outdoor-recreation",
        items: [
          { name: "Camping & Hiking", slug: "camping-hiking" },
          { name: "Team Sports", slug: "team-sports" },
          { name: "Fan Shop", slug: "fan-shop" },
        ]
      },
    ],
    brands: ["Decathlon", "Wilson", "Spalding", "Coleman"],
  },
  {
    id: 12,
    name: "Automotive & Motorbike",
    slug: "automotive-motorbike",
    icon: "🚗",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=400&auto=format&fit=crop",
    badge: "hot",
    subcategories: [
      { name: "Oil & Fluids", slug: "oil-fluids" },
      { name: "Car Interior Accessories", slug: "car-interior-accessories" },
      { name: "Car Exterior Accessories", slug: "car-exterior-accessories" },
      { name: "Car Parts & Spares", slug: "car-parts-spares" },
      { name: "Motorcycle Riding Gear", slug: "motorcycle-riding-gear" },
      { name: "Motorcycle Parts & Spares", slug: "motorcycle-parts-spares" },
      { name: "Vehicle Care", slug: "vehicle-care" },
    ],
    brands: ["Toyota", "Honda", "Shell", "Castrol"],
  },
];

export const apparelAccessories = [
  {
    id: 101,
    name: "Men's Luxury Sets",
    slug: "mens-sets",
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&auto=format&fit=crop",
    badge: "hot",
    startingPrice: "৳ 3,500",
    itemCount: "45 Items"
  },
  {
    id: 102,
    name: "Rhinestones & Jewels",
    slug: "rhinestones",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&auto=format&fit=crop",
    badge: "new",
    startingPrice: "৳ 1,800",
    itemCount: "82 Items"
  },
  {
    id: 103,
    name: "Sequins & Sparkles",
    slug: "sequins",
    image: "https://images.unsplash.com/photo-1576426863848-c21f53c60b19?w=500&auto=format&fit=crop",
    badge: "trending",
    startingPrice: "৳ 1,200",
    itemCount: "34 Items"
  },
  {
    id: 104,
    name: "Traditional Ethnic Wear",
    slug: "traditional-wear",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500&auto=format&fit=crop",
    badge: "hot",
    startingPrice: "৳ 4,500",
    itemCount: "120 Items"
  },
  {
    id: 105,
    name: "Sports & Athletic Jersey",
    slug: "sports-jersey",
    image: "https://images.unsplash.com/photo-1580087444075-816766dc82fb?w=500&auto=format&fit=crop",
    badge: "new",
    startingPrice: "৳ 2,100",
    itemCount: "60 Items"
  },
  {
    id: 106,
    name: "Designer Eyewear & Shades",
    slug: "sunglasses-eyewear",
    image: "https://images.unsplash.com/photo-1513073114158-9f121e707dc3?w=500&auto=format&fit=crop",
    badge: "trending",
    startingPrice: "৳ 1,800",
    itemCount: "95 Items"
  },
  {
    id: 107,
    name: "Leather Bags & Luggage",
    slug: "bags",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&auto=format&fit=crop",
    badge: "hot",
    startingPrice: "৳ 3,200",
    itemCount: "50 Items"
  },
  {
    id: 108,
    name: "Rhinestone Trims & Crafts",
    slug: "rhinestone-trim",
    image: "https://images.unsplash.com/photo-1611085383595-654848ed2bd0?w=500&auto=format&fit=crop",
    badge: "new",
    startingPrice: "৳ 950",
    itemCount: "40 Items"
  }
];

export const getCategoryBySlug = (slug) => {
  if (!slug) return null;
  const normSlug = slug.toLowerCase().replace(/ /g, '-');

  // 1. Search main categories
  const mainCat = categories.find(c => c.slug === normSlug || c.slug.toLowerCase() === normSlug);
  if (mainCat) return mainCat;

  // 2. Search subcategories & items
  for (const cat of categories) {
    if (cat.subcategories) {
      for (const sub of cat.subcategories) {
        if (sub.slug === normSlug || sub.slug?.toLowerCase() === normSlug) {
          return {
            id: sub.slug,
            name: sub.name,
            slug: sub.slug,
            parentSlug: cat.slug,
            parentName: cat.name,
            subcategories: sub.items || [],
            image: cat.image
          };
        }
        if (sub.items) {
          for (const item of sub.items) {
            if (item.slug === normSlug || item.slug?.toLowerCase() === normSlug) {
              return {
                id: item.slug,
                name: item.name,
                slug: item.slug,
                parentSlug: cat.slug,
                parentName: cat.name,
                image: cat.image
              };
            }
          }
        }
      }
    }
  }

  // 3. Universal Fallback: Construct category object from slug so no category URL ever returns a 404
  const formattedName = slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  return {
    id: slug,
    name: formattedName,
    slug: slug
  };
};

export const getAllSubcategories = () => {
  return categories.flatMap(c => 
    (c.subcategories || []).map(s => ({ 
      ...s, 
      parentCategory: c.slug, 
      parentName: c.name 
    }))
  );
};
