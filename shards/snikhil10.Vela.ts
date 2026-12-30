import { newestRelease } from '../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'snikhil-10',
			repo: 'Vela',
			asset: /^Vela-Setup-.*-x64\.exe$/,
			version: { asset: /^Vela-Setup-(\d+(?:\.\d+)+)-/ },
		}),
	urls: ({ data: { urls } }) => urls,
});
