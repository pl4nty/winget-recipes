export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RafalZG',
		repo: 'claude-sessions-sidekick',
	},
	urls: [
		'https://github.com/RafalZG/claude-sessions-sidekick/releases/download/v{version}/ClaudeSessionsSidekick-win-Setup.exe',
	],
});
