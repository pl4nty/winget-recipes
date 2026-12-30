import { newestRelease } from '../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'palermostest25',
			repo: 'Calculator',
			asset: /^Installer.*\.exe$/,
			version: { tag: /^Calculator(\d+(?:\.\d+)+)$/ },
		}),
	urls: ({ data: { urls } }) => urls,
});
