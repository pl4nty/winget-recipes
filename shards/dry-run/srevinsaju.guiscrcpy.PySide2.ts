import { newestRelease } from '../../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'srevinsaju',
			repo: 'guiscrcpy',
			asset: /^guiscrcpy-PySide2-x(?:64|86)\.exe$/,
			version: { tag: /^v(\d+(?:\.\d+)+)$/ },
		}),
	version: ({ version }) => version.replace(/\.(\d)(?=\.|$)/g, '.0$1'),
	urls: ({ data: { urls } }) => urls,
});
