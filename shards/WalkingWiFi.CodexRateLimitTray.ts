export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'walkingwifi28',
		repo: 'codex-rate-limit-tray-win',
	},
	urls: [
		'https://github.com/walkingwifi28/codex-rate-limit-tray-win/releases/download/{github.rawTag}/CodexRateLimitTray-{version}-win-x64-setup.exe',
	],
});
