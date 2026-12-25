export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'coldhighsun',
		repo: 'AIUsageMonitor',
	},
	urls: [
		'https://github.com/coldhighsun/AIUsageMonitor/releases/download/{github.rawTag}/aimon-cli-{github.rawTag}-win-x64.zip',
	],
});
