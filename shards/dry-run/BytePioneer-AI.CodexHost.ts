export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BytePioneer-AI',
		repo: 'codex-host',
	},
	urls: [
		'https://github.com/BytePioneer-AI/codex-host/releases/download/v{version}/codexhost-{version}-windows-x64.exe',
		'https://github.com/BytePioneer-AI/codex-host/releases/download/v{version}/codexhost-{version}-windows-arm64.exe',
	],
});
