export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CodeZeno',
		repo: 'Claude-Code-Usage-Monitor',
	},
	urls: [
		'https://github.com/CodeZeno/Claude-Code-Usage-Monitor/releases/download/v{version}/claude-code-usage-monitor.exe',
	],
});
