export const brands = [
  {
    id: 1,
    name: 'Apple',
    slug: 'apple',
    logo: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=300',
    banner: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=1200',
    description: 'Think Different. Premium iPhones, MacBooks, iPads, and accessories.',
    category: 'electronics-device',
    itemCount: 42,
    badge: 'Popular'
  },
  {
    id: 2,
    name: 'Samsung',
    slug: 'samsung',
    logo: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=300',
    banner: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=1200',
    description: 'Do What You Can\'t. Cutting-edge mobile technology & home appliances.',
    category: 'electronics-device',
    itemCount: 58,
    badge: 'Trending'
  },
  {
    id: 3,
    name: 'Sony',
    slug: 'sony',
    logo: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300',
    banner: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=1200',
    description: 'Be Moved. World-class noise cancelling headphones, audio & cameras.',
    category: 'electronics-device',
    itemCount: 31,
    badge: 'Top Rated'
  },
  {
    id: 4,
    name: 'Xiaomi',
    slug: 'xiaomi',
    logo: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=300',
    banner: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1200',
    description: 'Innovation for everyone. Value-packed smart devices & wearables.',
    category: 'electronics-device',
    itemCount: 45,
    badge: 'Best Value'
  },
  {
    id: 5,
    name: 'LG',
    slug: 'lg',
    logo: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=300',
    banner: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=1200',
    description: 'Life\'s Good. Ultra-HD TVs, smart refrigerators & home electronics.',
    category: 'tv-home-appliances',
    itemCount: 29,
    badge: 'Official'
  },
  {
    id: 6,
    name: 'Dell',
    slug: 'dell',
    logo: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=300',
    banner: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=1200',
    description: 'The power to do more. Laptops, monitors, and workstation computers.',
    category: 'electronics-device',
    itemCount: 36,
    badge: 'Official'
  },
  {
    id: 7,
    name: 'Nike',
    slug: 'nike',
    logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300',
    banner: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200',
    description: 'Just Do It. Athletic apparel, sneakers, and lifestyle accessories.',
    category: 'mens-fashion',
    itemCount: 64,
    badge: 'Hot'
  },
  {
    id: 8,
    name: 'Adidas',
    slug: 'adidas',
    logo: 'https://images.unsplash.com/photo-1518002171953-a080ee817e1f?w=300',
    banner: 'https://images.unsplash.com/photo-1518002171953-a080ee817e1f?w=1200',
    description: 'Impossible is Nothing. Premium sportswear & urban fashion.',
    category: 'mens-fashion',
    itemCount: 52,
    badge: 'Popular'
  },
  {
    id: 9,
    name: 'DullyMart Luxe',
    slug: 'dullymart-luxe',
    logo: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=300',
    banner: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1200',
    description: 'Exclusive DullyMart house brand. Premium silk sarees & traditional wear.',
    category: 'womens-girls-fashion',
    itemCount: 88,
    badge: 'Exclusive'
  },
  {
    id: 10,
    name: 'Gucci',
    slug: 'gucci',
    logo: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=300',
    banner: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=1200',
    description: 'Luxury Italian fashion. Designer eyewear, bags & high-end apparel.',
    category: 'watches-bags-jewellery',
    itemCount: 21,
    badge: 'Luxury'
  },
  {
    id: 11,
    name: 'Ray-Ban',
    slug: 'ray-ban',
    logo: 'https://images.unsplash.com/photo-1513073114158-9f121e707dc3?w=300',
    banner: 'https://images.unsplash.com/photo-1513073114158-9f121e707dc3?w=1200',
    description: 'Iconic eyewear since 1937. Classic aviators, wayfarers & shades.',
    category: 'womens-girls-fashion',
    itemCount: 35,
    badge: 'Classic'
  },
  {
    id: 12,
    name: 'Nivea',
    slug: 'nivea',
    logo: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=300',
    banner: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=1200',
    description: 'Trusted skin care products for face, body, and personal health.',
    category: 'health-beauty',
    itemCount: 40,
    badge: 'Popular'
  }
];

export const getBrandBySlug = (slug) => {
  if (!slug) return null;
  const normalized = slug.toLowerCase().replace(/\s+/g, '-');
  return brands.find(b => b.slug.toLowerCase() === normalized || b.name.toLowerCase() === slug.toLowerCase());
};
