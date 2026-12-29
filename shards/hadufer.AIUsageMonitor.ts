export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hadufer',
		repo: 'ai-usage-monitor',
	},
	urls: [
		'https://github.com/hadufer/ai-usage-monitor/releases/download/v{version}/ai-usage-monitor.exe',
	],
});
