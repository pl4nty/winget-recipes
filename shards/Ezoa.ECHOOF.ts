export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ezoa-page',
		repo: 'ECHOOF',
	},
	urls: ['https://github.com/ezoa-page/ECHOOF/releases/download/{github.rawTag}/ECHOOF.msi'],
});
