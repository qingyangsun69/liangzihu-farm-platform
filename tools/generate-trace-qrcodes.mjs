// 为每个品类生成溯源二维码 PNG，输出到 public/trace-qr/<slug>.png。
// 用法：node --env-file=.env.local --import tsx tools/generate-trace-qrcodes.mjs
// 二维码指向 TRACE_ORIGIN（未设置时取 APP_ORIGIN，最后回退本机地址）。
// 正式印刷前请把 TRACE_ORIGIN 换成固定域名后重新生成。
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import QRCode from 'qrcode';
import { traceProducts } from '../src/content/trace-products';

const origin = (process.env.TRACE_ORIGIN ?? process.env.APP_ORIGIN ?? 'http://127.0.0.1:3100').replace(/\/$/, '');
const outDir = new URL('../public/trace-qr/', import.meta.url);
await mkdir(outDir, { recursive: true });

for (const product of traceProducts) {
  const url = `${origin}/p/${product.slug}`;
  const file = fileURLToPath(new URL(`${product.slug}.png`, outDir));
  await QRCode.toFile(file, url, {
    width: 512,
    margin: 2,
    color: { dark: '#14532d', light: '#ffffff' },
  });
  console.log(`${product.name}\t${url}\tpublic/trace-qr/${product.slug}.png`);
}
console.log(`共生成 ${traceProducts.length} 张二维码，目录：public/trace-qr/`);
