import { newestRelease } from '../../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'hmailserver',
			repo: 'hmailserver',
			asset: /^hMailServer-[\d.]+-B\d+-x64\.exe$/,
			version: { tag: /^hMailServer-(\d+(?:\.\d+)+-b\d+)$/ },
		}),
	version: ({ version }) => version.replace('-b', '.'),
	urls: ({ data: { urls } }) => urls,
});
