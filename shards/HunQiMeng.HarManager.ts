export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OldSaltFish',
		repo: 'HarManager',
	},
	urls: [
		'https://github.com/OldSaltFish/HarManager/releases/download/{github.rawTag}/HarManager.exe',
	],
});
