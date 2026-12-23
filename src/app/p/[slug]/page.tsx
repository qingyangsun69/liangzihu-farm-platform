import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { findTraceProduct, traceProducts } from '@/content/trace-products';

export function generateStaticParams() {
  return traceProducts.map((product) => ({ slug: product.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = findTraceProduct(slug);
  if (!product) return { title: '品类不存在' };
  return {
    title: `${product.name} · 梁子湖农场溯源`,
    description: `${product.origin}${product.name}，${product.year} 年${product.category}品类，${product.tagline}`,
    robots: { index: true, follow: true },
  };
}

const card: React.CSSProperties = {
  background: '#ffffff',
  borderRadius: 14,
  padding: '18px 20px',
  marginBottom: 14,
  boxShadow: '0 1px 4px rgba(15, 40, 24, 0.06)',
};

const sectionTitle: React.CSSProperties = {
  fontSize: 17,
  fontWeight: 700,
  color: '#14532d',
  margin: '0 0 12px',
};

export default async function TraceProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = findTraceProduct(slug);
  if (!product) notFound();

  return (
    <main style={{ background: '#f3f5f0', minHeight: '100vh', fontFamily: 'system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif', color: '#1f2933' }}>
      <div style={{ maxWidth: 760, margin: '0 auto', padding: '0 0 32px' }}>
        <header style={{ background: 'linear-gradient(135deg, #14532d 0%, #1f6b3a 100%)', color: '#fff', padding: '34px 22px 28px', borderRadius: '0 0 18px 18px' }}>
          <p style={{ margin: 0, fontSize: 13, letterSpacing: 2, opacity: 0.85 }}>梁子湖农场 · {product.year} 年{product.category}品类</p>
          <h1 style={{ margin: '10px 0 6px', fontSize: 34, fontWeight: 800 }}>{product.name}</h1>
          <p style={{ margin: 0, fontSize: 15, opacity: 0.95 }}>{product.tagline}</p>
          <div style={{ marginTop: 18, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <span style={{ background: 'rgba(255,255,255,0.16)', borderRadius: 999, padding: '5px 12px', fontSize: 13 }}>{product.variety}</span>
            <span style={{ background: 'rgba(255,255,255,0.16)', borderRadius: 999, padding: '5px 12px', fontSize: 13 }}>{product.origin}</span>
          </div>
        </header>

        <div style={{ padding: '18px 16px 0' }}>
          <section style={card}>
            <h2 style={sectionTitle}>产品介绍</h2>
            <p style={{ margin: 0, lineHeight: 1.85, fontSize: 15 }}>{product.description}</p>
          </section>

          <section style={card}>
            <h2 style={sectionTitle}>生产与采收过程</h2>
            <ol style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {product.process.map((step, index) => (
                <li key={step.title} style={{ display: 'flex', gap: 12, padding: '10px 0', borderBottom: index === product.process.length - 1 ? 'none' : '1px dashed #d9e2d5' }}>
                  <span style={{ flex: '0 0 26px', height: 26, borderRadius: '50%', background: '#14532d', color: '#fff', fontSize: 13, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 2 }}>{index + 1}</span>
                  <div>
                    <strong style={{ fontSize: 15 }}>{step.title}</strong>
                    <p style={{ margin: '4px 0 0', fontSize: 14, lineHeight: 1.75, color: '#4b5563' }}>{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section style={card}>
            <h2 style={sectionTitle}>检测与资质</h2>
            <p style={{ margin: 0, lineHeight: 1.85, fontSize: 15, color: '#4b5563', background: '#f3f5f0', borderRadius: 10, padding: '12px 14px' }}>{product.testStatus}</p>
          </section>

          <section style={card}>
            <h2 style={sectionTitle}>食用与保存</h2>
            <p style={{ margin: 0, lineHeight: 1.85, fontSize: 15 }}>{product.usage}</p>
          </section>

          <footer style={{ textAlign: 'center', fontSize: 12.5, color: '#6b7280', lineHeight: 1.9, marginTop: 18 }}>
            <p style={{ margin: 0 }}>梁子湖农场 · {product.origin}</p>
            <p style={{ margin: 0 }}>本页为农场公开的品类信息；实际批次、农事记录与检测资料以平台登记为准。</p>
          </footer>
        </div>
      </div>
    </main>
  );
}
