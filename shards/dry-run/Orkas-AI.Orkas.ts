export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^Orkas\.Setup\.(\d+(?:\.\d+)+)\.exe$/im,
		).groups[0],
	github: {
		owner: 'Orkas-AI',
		repo: 'Orkas',
		method: 'api-latest',
		assetRegex: /^Orkas\.Setup\.[\d.]+\.exe$/i,
	},
});
