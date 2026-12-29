export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^Reor_(\d+(?:\.\d+)+)\.exe$/im,
		).groups[0],
	github: {
		owner: 'reorproject',
		repo: 'reor',
		method: 'api-latest',
		assetRegex: /^Reor_[\d.]+\.exe$/i,
	},
});
