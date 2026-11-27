import { type CollectionEntry, getCollection } from 'astro:content';
import type { CategorySlug } from '../consts';

export type Post = CollectionEntry<'posts'>;

/** 최신순으로 정렬된 글 목록. 배포 빌드에서는 draft 글을 뺀다. */
export async function getPosts(category?: CategorySlug): Promise<Post[]> {
	const posts = await getCollection('posts', ({ data }) => {
		if (import.meta.env.PROD && data.draft) return false;
		return category ? data.category === category : true;
	});
	return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** 26. 11. 27. 형식 */
export function formatDate(date: Date): string {
	return date.toLocaleDateString('ko-KR', {
		year: '2-digit',
		month: '2-digit',
		day: '2-digit',
		timeZone: 'Asia/Seoul',
	});
}
