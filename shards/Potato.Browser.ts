export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^POTATO\.Browser\.Setup\.(\d+(?:\.\d+)+)\.exe$/im,
		).groups[0],
	github: {
		owner: 'Rohit978',
		repo: 'potato-browser',
		method: 'api-latest',
		assetRegex: /^POTATO\.Browser\.Setup\.[\d.]+\.exe$/i,
	},
});
