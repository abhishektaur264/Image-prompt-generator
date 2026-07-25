import fs from 'fs';
import path from 'path';

export async function generateMarketingImage(jobId, productName, prompt) {
  const publicUrl = process.env.PUBLIC_URL || 'http://localhost:5000';
  const uploadDir = process.env.UPLOAD_DIR || 'uploads';

  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  // 1. Check if external IMAGE_API_KEY is configured
  const imageApiKey = process.env.IMAGE_API_KEY;
  if (imageApiKey && imageApiKey !== 'your_image_api_key' && imageApiKey !== 'your_image_api_key_here') {
    try {
      // Example call to Stability or custom Image API
      // If live API key available, call it here...
    } catch (err) {
      console.warn('[Image API] Error calling external API:', err.message);
    }
  }

  // 2. Pollinations AI free dynamic generation with safe URL encoding
  try {
    const encodedPrompt = encodeURIComponent(`${productName}, e-commerce commercial product shot, ${prompt.substring(0, 100)}`);
    const pollinationsUrl = `https://pollinations.ai/p/${encodedPrompt}?width=800&height=600&seed=${Math.floor(Math.random() * 1000000)}&nologo=true`;
    return pollinationsUrl;
  } catch (err) {
    console.warn('[Image Service] Error creating remote image URL, using local rendered poster:', err.message);
  }

  // 3. Fallback: Generate dynamic SVG poster locally saved in uploads
  const filename = `result-${jobId}.svg`;
  const filePath = path.join(uploadDir, filename);

  const colors = [
    ['#0F2027', '#203A43', '#2C5364'],
    ['#1A2980', '#26D0CE'],
    ['#141E30', '#243B55'],
    ['#8E2DE2', '#4A00E0']
  ];
  const palette = colors[Math.floor(Math.random() * colors.length)];
  const gradientId = `grad-${jobId}`;

  const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
  <defs>
    <linearGradient id="${gradientId}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${palette[0]}" />
      <stop offset="50%" stop-color="${palette[1]}" />
      <stop offset="100%" stop-color="${palette[2] || palette[1]}" />
    </linearGradient>
    <filter id="glow">
      <feGaussianBlur stdDeviation="8" result="coloredBlur"/>
      <feMerge>
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>

  <!-- Background -->
  <rect width="800" height="600" fill="url(#${gradientId})" />
  
  <!-- Decorative Shapes -->
  <circle cx="400" cy="250" r="160" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="3" />
  <circle cx="400" cy="250" r="140" fill="rgba(255,255,255,0.05)" />
  <rect x="250" y="120" width="300" height="260" rx="20" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.2)" stroke-width="1.5" />

  <!-- Icon/Badge -->
  <g transform="translate(370, 180)">
    <path d="M30 0 L60 50 L0 50 Z" fill="#6366F1" filter="url(#glow)" />
    <circle cx="30" cy="25" r="8" fill="#A855F7" />
  </g>

  <!-- Text Overlay -->
  <text x="400" y="320" text-anchor="middle" fill="#FFFFFF" font-family="system-ui, -apple-system, sans-serif" font-weight="700" font-size="28" letter-spacing="1">
    ${escapeXml(productName)}
  </text>
  
  <text x="400" y="355" text-anchor="middle" fill="#A5B4FC" font-family="system-ui, -apple-system, sans-serif" font-weight="500" font-size="16">
    AI GENERATED CONTENT
  </text>

  <rect x="100" y="440" width="600" height="100" rx="12" fill="rgba(0,0,0,0.3)" stroke="rgba(255,255,255,0.1)" />
  
  <text x="400" y="475" text-anchor="middle" fill="#E2E8F0" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-style="italic">
    "${escapeXml(prompt.length > 90 ? prompt.substring(0, 87) + '...' : prompt)}"
  </text>
</svg>`;

  fs.writeFileSync(filePath, svgContent, 'utf-8');
  return `${publicUrl}/uploads/${filename}`;
}

function escapeXml(unsafe) {
  return String(unsafe || '').replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '&': return '&amp;';
      case '\'': return '&apos;';
      case '"': return '&quot;';
      default: return c;
    }
  });
}
