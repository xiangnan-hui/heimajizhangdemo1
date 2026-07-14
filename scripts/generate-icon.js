/**
 * 生成黑马记账 App 图标
 * 用 sharp 创建一个 1024x1024 的 PNG 源图，再用 tauri icon 命令生成所有尺寸
 */
import sharp from 'sharp';

const SIZE = 1024;
const SVG = `
<svg width="${SIZE}" height="${SIZE}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- 背景渐变：匹配 app 主题色 -->
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#FF6B6B"/>
      <stop offset="100%" style="stop-color:#ee5a24"/>
    </linearGradient>
  </defs>

  <!-- 圆角矩形背景 -->
  <rect width="${SIZE}" height="${SIZE}" rx="${SIZE * 0.2}" fill="url(#bg)"/>

  <!-- 外圈圆环 -->
  <circle cx="${SIZE / 2}" cy="${SIZE * 0.42}" r="${SIZE * 0.22}"
          fill="none" stroke="white" stroke-width="${SIZE * 0.025}" opacity="0.9"/>

  <!-- ¥ 符号 -->
  <text x="${SIZE / 2}" y="${SIZE * 0.50}" text-anchor="middle"
        font-family="Arial, sans-serif" font-weight="bold"
        font-size="${SIZE * 0.35}" fill="white">¥</text>

  <!-- 底部小字 -->
  <text x="${SIZE / 2}" y="${SIZE * 0.88}" text-anchor="middle"
        font-family="Arial, sans-serif" font-weight="bold"
        font-size="${SIZE * 0.09}" fill="white" opacity="0.85"
        letter-spacing="8">黑马记账</text>
</svg>
`;

async function main() {
  console.log('生成源图标 1024x1024...');
  await sharp(Buffer.from(SVG))
    .png()
    .toFile('app-icon.png');

  console.log('源图标已生成: app-icon.png');
  console.log('接下来运行: npx tauri icon app-icon.png 来生成所有尺寸');
}

main().catch(console.error);
