export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SnosMe',
		repo: 'awakened-poe-trade',
	},
	urls: [
		'https://github.com/SnosMe/awakened-poe-trade/releases/download/v{version}/Awakened-PoE-Trade-Setup-{version}.exe',
	],
});
