export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'louisjrdev',
		repo: 'media-cli',
	},
	urls: ['https://github.com/louisjrdev/media-cli/releases/download/{github.rawTag}/media-cli.exe'],
});
