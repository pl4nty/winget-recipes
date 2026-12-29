export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^LANService\.Setup\.(\d+(?:\.\d+)+)\.exe$/im,
		).groups[0],
	github: {
		owner: 'mscststs',
		repo: 'LANService',
		method: 'api-latest',
		assetRegex: /^LANService\.Setup\.[\d.]+\.exe$/i,
	},
});
