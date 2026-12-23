import type { Metadata } from 'next';
import Link from 'next/link';
import { traceProducts, type TraceProduct } from '@/content/trace-products';

export const metadata: Metadata = {
  title: '溯源专区 · 梁子湖农场',
  description: '梁子湖农场 2026 年种养殖品类溯源专区，每个品类都可扫码查证：产品介绍、生产过程、检测与资质状态。',
};

const groups: { key: string; title: string; subtitle: string; match: (p: TraceProduct) => boolean }[] = [
  { key: 'grain', title: 'R · 粮食与油料', subtitle: '水稻、油菜 · 按品种与批次管理', match: (p) => p.slug.startsWith('rice-') || p.slug === 'rapeseed' },
  { key: 'aquatic', title: 'F · 水产养殖', subtitle: '塘口养殖 · 检验批放行', match: (p) => ['wuchang-fish', 'four-major-carps', 'crayfish', 'crab'].includes(p.slug) },
  { key: 'poultry', title: 'P · 家禽', subtitle: '防疫与投喂留痕', match: (p) => p.slug === 'duck' },
  { key: 'orchard', title: 'O · 果园', subtitle: '分时采收 · 分级检测', match: (p) => ['orange', 'pomelo', 'peach'].includes(p.slug) },
];

export default function TraceIndexPage() {
  return (
    <main style={{ background: '#f3f5f0', minHeight: '100vh', fontFamily: 'system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif', color: '#1f2933' }}>
      <div style={{ maxWidth: 960, margin: '0 auto', padding: '0 16px 40px' }}>
        <header style={{ background: 'linear-gradient(135deg, #14532d 0%, #1f6b3a 100%)', color: '#fff', borderRadius: 16, marginTop: 20, padding: '22px 26px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <span style={{ fontSize: 14, opacity: 0.85 }}>梁子湖稻果渔农场</span>
            <strong style={{ fontSize: 26, letterSpacing: 2 }}>溯源专区</strong>
          </div>
          <p style={{ margin: 0, fontSize: 13, lineHeight: 1.8, opacity: 0.92, maxWidth: 460 }}>每件产品都可扫码查证：生产、检测、审核放行全程留痕，首次查验时间公开可见。</p>
        </header>

        {groups.map((group) => {
          const items = traceProducts.filter(group.match);
          if (!items.length) return null;
          return (
            <section key={group.key} style={{ marginTop: 26 }}>
              <h2 style={{ fontSize: 18, color: '#14532d', margin: '0 0 4px' }}>{group.title}</h2>
              <p style={{ margin: '0 0 14px', fontSize: 13, color: '#6b7280' }}>{group.subtitle}</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: 16 }}>
                {items.map((product) => (
                  <article key={product.slug} style={{ background: '#fff', borderRadius: 14, padding: 16, boxShadow: '0 1px 4px rgba(15, 40, 24, 0.06)' }}>
                    <div style={{ display: 'flex', gap: 14 }}>
                      <img src={`/trace-qr/${product.slug}.png`} alt={`${product.name}溯源二维码`} width={86} height={86} style={{ flex: '0 0 86px', borderRadius: 8, border: '1px solid #e2e8dc' }} />
                      <div>
                        <h3 style={{ margin: '0 0 6px', fontSize: 17 }}>{product.name}</h3>
                        <p style={{ margin: '0 0 6px', fontSize: 12.5, color: '#4b5563' }}>{product.variety} · {product.year}</p>
                        <p style={{ margin: 0, fontSize: 12, color: '#14532d', background: '#eef4ea', display: 'inline-block', borderRadius: 6, padding: '3px 8px' }}>检测资料陆续补充</p>
                      </div>
                    </div>
                    <p style={{ margin: '12px 0 0', fontSize: 13, color: '#4b5563', lineHeight: 1.7 }}>{product.origin}</p>
                    <Link href={`/p/${product.slug}`} style={{ display: 'inline-block', marginTop: 10, fontSize: 13, color: '#14532d', fontWeight: 600, textDecoration: 'none' }}>扫码或点击查看完整溯源 →</Link>
                  </article>
                ))}
              </div>
            </section>
          );
        })}

        <footer style={{ textAlign: 'center', fontSize: 12.5, color: '#6b7280', marginTop: 30, lineHeight: 1.9 }}>
          <p style={{ margin: 0 }}>梁子湖农场 · 2026 年种养殖品类</p>
          <p style={{ margin: 0 }}>检测与资质以农场登记和实际报告为准；批次级审核发布记录见平台质量与溯源模块。</p>
        </footer>
      </div>
    </main>
  );
}
