export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'anshppatel4-crypto',
		repo: 'recallos',
	},
	urls: [
		'https://github.com/anshppatel4-crypto/recallos/releases/download/{github.rawTag}/RecallOS-Setup.exe',
	],
});
