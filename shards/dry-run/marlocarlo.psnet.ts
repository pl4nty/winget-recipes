export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'psmux',
		repo: 'psnet',
	},
	urls: ['https://github.com/psmux/psnet/releases/download/v{version}/psnet.exe'],
});
