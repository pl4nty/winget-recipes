export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^FerrumPix-(\d+(?:\.\d+)+-\d+)-win-x64-Setup\.exe$/im,
		).groups[0],
	github: {
		owner: 'Bitpainter75',
		repo: 'FerrumPix',
		method: 'api-latest',
		assetRegex: /^FerrumPix-[\d.]+-\d+-win-x64-Setup\.exe$/i,
	},
});
