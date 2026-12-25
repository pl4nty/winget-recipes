export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'snyk',
		repo: 'cli',
	},
	urls: ['https://github.com/snyk/cli/releases/download/v{version}/snyk-win.exe'],
});
