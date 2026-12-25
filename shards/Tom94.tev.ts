export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Tom94',
		repo: 'tev',
	},
	urls: ['https://github.com/Tom94/tev/releases/download/v{version}/tev-installer.msi'],
});
