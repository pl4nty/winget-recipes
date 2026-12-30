import { newestRelease } from '../../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'refactoringhq',
			repo: 'tolaria',
			tag: /^v\d{4}-\d\d-\d\d$/,
			asset: /^Tolaria_.*_x64-setup\.exe$/,
			version: { asset: /^Tolaria_(\d+(?:\.\d+)+)_/ },
		}),
	urls: ({ data: { urls } }) => urls,
});
