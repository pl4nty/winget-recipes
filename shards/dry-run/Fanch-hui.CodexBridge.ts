export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Fanch-hui',
		repo: 'codex-bridge',
	},
	urls: [
		'https://github.com/Fanch-hui/codex-bridge/releases/download/v{version}/CodexBridge-Windows-x64-{version}-Setup.exe',
	],
});
