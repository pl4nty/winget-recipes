export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LouisHitchcock',
		repo: 'serialMonitor',
	},
	urls: [
		'https://github.com/LouisHitchcock/serialMonitor/releases/download/{github.rawTag}/SerialMonitor.exe',
	],
});
