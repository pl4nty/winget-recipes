import { newestRelease } from '../../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'oldcai',
			repo: 'LazyTyper-releases',
			asset: /^LazyTyper_.*_x64-setup\.exe$/,
			version: { tag: /^v(\d+(?:\.\d+)+)-windows$/ },
		}),
	urls: ({ data: { urls } }) => urls,
});
