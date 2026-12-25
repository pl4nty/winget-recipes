export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'WJZ-P',
		repo: 'TFT-Hextech-Helper',
	},
	urls: [
		'https://github.com/WJZ-P/TFT-Hextech-Helper/releases/download/v{version}/tft-hextech-helper-{version}-setup.exe',
	],
});
