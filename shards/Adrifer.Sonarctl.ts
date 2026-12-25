export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'adrifer',
		repo: 'sonarctl',
	},
	urls: ['https://github.com/adrifer/sonarctl/releases/download/{github.rawTag}/sonarctl.exe'],
});
