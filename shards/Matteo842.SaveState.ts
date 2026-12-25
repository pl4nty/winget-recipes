export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Matteo842',
		repo: 'SaveState',
	},
	urls: [
		'https://github.com/Matteo842/SaveState/releases/download/{github.rawTag}/SaveState_{github.rawTag}_Win.zip',
	],
});
