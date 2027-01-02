import { newestRelease } from '../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'CathedralOS',
			repo: 'Omega',
			asset: /^omega-.*-x86_64-pc-windows-msvc\.zip$/,
			version: { tag: /^v(\d+(?:\.\d+)+(?:-[a-z]+\.\d+)?)$/ },
		}),
	urls: ({ data: { urls } }) => urls,
});
