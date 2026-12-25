export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ezoa-page',
		repo: 'ERCHA',
	},
	urls: ['https://github.com/ezoa-page/ERCHA/releases/download/{github.rawTag}/ERCHA.msi'],
});
