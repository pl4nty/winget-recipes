export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'viorizz',
		repo: 'diskutility',
	},
	urls: ['https://github.com/viorizz/diskutility/releases/download/v{version}/diskutility.exe'],
});
