export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JanusMael',
		repo: 'ClaudeForge',
	},
	urls: [
		'https://github.com/JanusMael/ClaudeForge/releases/download/{github.rawTag}/ClaudeForge-win-arm64.zip',
		'https://github.com/JanusMael/ClaudeForge/releases/download/{github.rawTag}/ClaudeForge-win-x64.zip',
	],
});
