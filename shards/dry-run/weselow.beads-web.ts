export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'weselow',
		repo: 'beads-web',
	},
	urls: ['https://github.com/weselow/beads-web/releases/download/v{version}/beads-web-win-x64.exe'],
});
