// @ts-check

import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// 실제 사이트 주소 (RSS, sitemap, OG 태그에 쓰임). GitHub Pages 사용자 사이트라 base 경로는 필요 없음
	site: 'https://geunseonkim.github.io',
	integrations: [sitemap()],
	// mermaid는 다이어그램이 있는 글에서만 따로 불러오므로 큰 파일 경고는 무시
	vite: { build: { chunkSizeWarningLimit: 2000 } },
	markdown: {
		// mermaid 코드블록은 하이라이팅하지 않고 그대로 둔다 → 브라우저에서 다이어그램으로 그림
		syntaxHighlight: { type: 'shiki', excludeLangs: ['mermaid'] },
		shikiConfig: {
			themes: { light: 'github-light', dark: 'github-dark' },
		},
	},
});
