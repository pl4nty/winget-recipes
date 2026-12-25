export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wanshuiyin',
		repo: 'Auto-claude-code-research-in-sleep',
	},
	urls: [
		'https://github.com/wanshuiyin/Auto-claude-code-research-in-sleep/releases/download/v{version}/aris-code-windows-x64.zip',
	],
});
