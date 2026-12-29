export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'huvubb',
		repo: 'Game-modifier-for-the-Windows-version',
		tagRegex: /^windows-snapshot-/,
	},
	urls: [
		'https://github.com/huvubb/Game-modifier-for-the-Windows-version/releases/download/{github.rawTag}/GhostTrainer.exe',
	],
});
