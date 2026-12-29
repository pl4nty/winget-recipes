export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^NetSend\.Setup\.(\d+(?:\.\d+)+)\.exe$/im,
		).groups[0],
	github: {
		owner: 'williamnie',
		repo: 'netSend',
		method: 'api-latest',
		assetRegex: /^NetSend\.Setup\.[\d.]+\.exe$/i,
	},
});
