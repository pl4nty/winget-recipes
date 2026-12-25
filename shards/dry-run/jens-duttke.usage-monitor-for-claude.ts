export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jens-duttke',
		repo: 'usage-monitor-for-claude',
	},
	urls: [
		'https://github.com/jens-duttke/usage-monitor-for-claude/releases/download/v{version}/UsageMonitorForClaude.exe',
	],
});
