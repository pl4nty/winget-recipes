export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'longbridge',
		repo: 'longbridge-terminal',
	},
	urls: [
		'https://github.com/longbridge/longbridge-terminal/releases/download/v{version}/longbridge-terminal-windows-amd64.zip',
	],
});
