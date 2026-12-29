export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^PilotDeck-(\d+(?:\.\d+)+)-win-x64-setup\.exe$/im,
		).groups[0],
	github: {
		owner: 'OpenBMB',
		repo: 'PilotDeck',
		method: 'api-latest',
		assetRegex: /^(?:PilotDeck-[\d.]+-win-arm64-setup\.exe|PilotDeck-[\d.]+-win-x64-setup\.exe)$/i,
	},
});
