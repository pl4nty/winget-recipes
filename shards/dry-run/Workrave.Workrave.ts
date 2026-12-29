export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^workrave-windows-(\d+(?:\.\d+)+)\.exe$/im,
		).groups[0],
	github: {
		owner: 'rcaelers',
		repo: 'workrave',
		method: 'api-list',
		tagRegex: /^v[\d_]+$/,
		perPage: 100,
		assetRegex: /^workrave-windows-[\d.]+\.exe$/i,
	},
});
