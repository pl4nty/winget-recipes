export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'snijderlab',
		repo: 'align-cli',
	},
	urls: ['https://github.com/snijderlab/align-cli/releases/download/v{version}/align.exe'],
});
