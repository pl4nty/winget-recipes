export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'timkicker',
		repo: 'podliner',
	},
	urls: ['https://github.com/timkicker/podliner/releases/download/v{version}/podliner-win-x64.exe'],
});
