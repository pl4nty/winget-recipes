import { newestRelease } from '../../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'Sakana-yuyu',
			repo: 'deepseek-harness-desktop',
			asset: /windows-x64-setup\.exe$/,
			version: { tag: /^(desktop-v\d.*)$/ },
		}),
	urls: ({ data: { urls } }) => urls,
});
