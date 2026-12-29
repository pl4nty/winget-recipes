export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PriyanshuGeTRekT',
		repo: 'Universal-Monitor-Brightness-control',
	},
	urls: [
		'https://github.com/PriyanshuGeTRekT/Universal-Monitor-Brightness-control/releases/download/v{version}/BrightnessTray.exe',
	],
});
