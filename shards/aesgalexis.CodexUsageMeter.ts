export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aesgalexis',
		repo: 'codex-usage-meter-windows',
	},
	urls: [
		'https://github.com/aesgalexis/codex-usage-meter-windows/releases/download/{github.rawTag}/CodexUsageMeter-Setup-win-x64.exe',
	],
});
