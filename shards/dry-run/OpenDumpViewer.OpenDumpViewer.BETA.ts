import { newestRelease } from '../../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'Open-DUMP-Viewer',
			repo: 'Open-DUMP-Viewer',
			asset: /_installer_(?:x64|arm64)\.exe$/,
			version: { tag: /^v(\d+(?:\.\d+)+)-beta$/ },
		}),
	urls: ({ data: { urls } }) => urls,
});
