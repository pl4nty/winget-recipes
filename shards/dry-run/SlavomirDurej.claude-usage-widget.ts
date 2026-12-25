export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SlavomirDurej',
		repo: 'claude-usage-widget',
	},
	urls: [
		'https://github.com/SlavomirDurej/claude-usage-widget/releases/download/v{version}/Claude-Usage-Widget-{version}-win-Setup.exe',
	],
});
