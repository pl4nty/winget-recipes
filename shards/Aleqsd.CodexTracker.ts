export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Aleqsd',
		repo: 'codex-tracker',
	},
	urls: [
		'https://github.com/Aleqsd/codex-tracker/releases/download/{github.rawTag}/CodexTracker-{version}-Setup.exe',
	],
});
