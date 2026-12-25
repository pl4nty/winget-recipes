export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'openclaw',
		repo: 'openclaw-windows-node',
	},
	urls: [
		'https://github.com/openclaw/openclaw-windows-node/releases/download/v{version}/OpenClawCompanion-Setup-x64.exe',
		'https://github.com/openclaw/openclaw-windows-node/releases/download/v{version}/OpenClawCompanion-Setup-arm64.exe',
	],
});
