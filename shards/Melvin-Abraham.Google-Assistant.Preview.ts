import { newestRelease } from '../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'Melvin-Abraham',
			repo: 'Google-Assistant-Unofficial-Desktop-Client',
			asset: /^Google_Assistant-Setup-.*\.exe$/,
			version: { tag: /^v(\d+(?:\.\d+)+-[a-z]+\.\d+)$/ },
		}),
	urls: ({ data: { urls } }) => urls,
});
