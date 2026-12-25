export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'EazyHood',
		repo: 'AppCloner',
	},
	urls: ['https://github.com/EazyHood/AppCloner/releases/download/{github.rawTag}/AppCloner.exe'],
});
