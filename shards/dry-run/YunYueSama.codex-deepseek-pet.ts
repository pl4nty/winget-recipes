import { newestRelease } from '../../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'YunYueSama',
			repo: 'codex-deepseek-pet',
			asset: /Setup.*x64\.exe$/i,
			version: { tag: /^v(\d.*)$/ },
		}),
	urls: ({ data: { urls } }) => urls,
});
