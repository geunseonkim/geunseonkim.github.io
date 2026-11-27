// 사이트 전체에서 쓰는 설정. 여기만 고치면 헤더/메타 태그/RSS에 반영된다.
export const SITE = {
	title: '김근선',
	description: '개발하면서 배우고 깨달은 것들을 기록합니다.',
	author: '김근선',
	github: 'https://github.com/geunseonkim',
	email: 'guensoen@gmail.com',
};

// 보여줄지 말지 정하는 스위치. 준비되면 true로 바꾸기
export const SHOW = {
	homeBio: false, // 홈의 짧은 소개글 (+ 더보기)
	about: false, // "나" 페이지 전체 (메뉴의 '나', 소개글, Email, GitHub)
	resume: false, // "나" 페이지 안의 이력 (경험, 프로젝트, 기술). about이 켜져 있어야 보임
};

// 홈에 보여줄 최근 글 개수
export const RECENT_POSTS_COUNT = 5;

// 카테고리를 추가하려면 여기에 한 줄 추가하면 된다.
// slug: URL과 글 frontmatter에 쓰는 값 / label: 화면에 보이는 이름
export const CATEGORIES = [
	{ slug: 'retro', label: '회고' },
	{ slug: 'study', label: '스터디' },
	{ slug: 'thoughts', label: '생각' },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]['slug'];

export const CATEGORY_SLUGS = CATEGORIES.map((c) => c.slug) as [CategorySlug, ...CategorySlug[]];

export function categoryLabel(slug: CategorySlug): string {
	return CATEGORIES.find((c) => c.slug === slug)?.label ?? slug;
}
