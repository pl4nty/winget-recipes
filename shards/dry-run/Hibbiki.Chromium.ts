import { newestRelease } from '../../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'Hibbiki',
			repo: 'chromium-win64',
			asset: /^mini_installer\.exe$/,
			version: { tag: /^v(\d+(?:\.\d+)+)-r\d+$/ },
		}),
	urls: ({ data: { urls } }) => urls,
});
