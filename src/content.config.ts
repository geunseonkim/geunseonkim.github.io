import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORY_SLUGS } from './consts';

// src/content/posts/ 아래의 마크다운 파일이 전부 글이 된다.
// - posts/my-post.md            → /posts/my-post/
// - posts/my-post/index.md      → /posts/my-post/  (이미지를 같은 폴더에 둘 때)
const posts = defineCollection({
	loader: glob({ base: './src/content/posts', pattern: '**/*.md' }),
	schema: z.object({
		title: z.string(),
		description: z.string().optional(),
		date: z.coerce.date(),
		category: z.enum(CATEGORY_SLUGS),
		// true로 두면 로컬(npm run dev)에서만 보이고 배포에는 안 나간다
		draft: z.boolean().default(false),
	}),
});

export const collections = { posts };
