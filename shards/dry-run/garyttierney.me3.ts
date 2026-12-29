export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'garyttierney',
		repo: 'me3',
	},
	urls: ['https://github.com/garyttierney/me3/releases/download/v{version}/me3_installer.exe'],
});
