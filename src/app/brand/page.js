import Link from 'next/link';
import { brands } from '@/data/brands';

export default function AllBrandsPage() {
  return (
    <div style={{ backgroundColor: '#f8f9fa', minHeight: '80vh', paddingBottom: '60px' }}>
      <div style={{ background: 'white', padding: '12px 0', borderBottom: '1px solid #eef2f6', fontSize: '0.85rem' }}>
        <div className="container">
          <Link href="/">Home</Link> / <span style={{ color: '#888' }}>All Brands</span>
        </div>
      </div>

      <div style={{ background: 'linear-gradient(135deg, #1e293b, #0f172a)', color: 'white', padding: '50px 0', textAlign: 'center', marginBottom: '40px' }}>
        <div className="container">
          <h1 style={{ fontSize: '2.4rem', fontWeight: '900', marginBottom: '10px' }}>Official Brand Stores</h1>
          <p style={{ color: '#cbd5e1', fontSize: '1rem', maxWidth: '600px', margin: '0 auto 20px' }}>
            Shop authentic products directly from leading global & local brands with guaranteed warranty.
          </p>
        </div>
      </div>

      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '20px' }}>
          {brands.map((b) => (
            <Link 
              key={b.id} 
              href={`/brand/${b.slug}`}
              style={{
                display: 'flex',
                flexDirection: 'column',
                background: 'white',
                borderRadius: '12px',
                padding: '20px',
                border: '1px solid #eef2f6',
                boxShadow: '0 4px 15px rgba(0,0,0,0.03)',
                textDecoration: 'none',
                transition: 'transform 0.25s ease, box-shadow 0.25s ease'
              }}
            >
              <div style={{ width: '100%', height: '120px', borderRadius: '8px', overflow: 'hidden', marginBottom: '14px', background: '#f8f9fa' }}>
                <img src={b.logo} alt={b.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#1a1a1a', margin: 0 }}>{b.name}</h3>
                {b.badge && (
                  <span style={{ background: '#e94560', color: 'white', fontSize: '0.65rem', fontWeight: '700', padding: '2px 8px', borderRadius: '10px', textTransform: 'uppercase' }}>
                    {b.badge}
                  </span>
                )}
              </div>
              <p style={{ fontSize: '0.8rem', color: '#666', margin: '0 0 12px 0', lineHeight: '1.4', flex: 1 }}>
                {b.description}
              </p>
              <span style={{ fontSize: '0.82rem', fontWeight: '700', color: '#e94560' }}>
                Shop {b.itemCount}+ Products &rarr;
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
