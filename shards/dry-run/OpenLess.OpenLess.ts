import { newestRelease } from '../../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'Open-Less',
			repo: 'openless',
			asset: /^OpenLess_.*_x64(?:-setup\.exe|_en-US\.msi)$/,
			version: { tag: /^v(\d+(?:\.\d+)+)-tauri$/ },
		}),
	urls: ({ data: { urls } }) => urls,
});
