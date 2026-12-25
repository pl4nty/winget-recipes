export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ultrapoci',
		repo: 'scp_terminal',
	},
	urls: [
		'https://github.com/ultrapoci/scp_terminal/releases/download/{github.rawTag}/scp_terminal.zip',
	],
});
