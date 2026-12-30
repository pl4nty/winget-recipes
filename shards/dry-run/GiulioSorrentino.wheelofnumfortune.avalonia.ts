import { newestRelease } from '../../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: () =>
		newestRelease({
			owner: 'GiulianoSpaghetti',
			repo: 'WheelOfNumFortune.Material',
			asset: /^wheelofnumfortune\.avalonia-.*-material-amd64\.msi$/,
			version: { asset: /-(\d+(?:\.\d+)+)-material/ },
		}),
	urls: ({ data: { urls } }) => urls,
});
