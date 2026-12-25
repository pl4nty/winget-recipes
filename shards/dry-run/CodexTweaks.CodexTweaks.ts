export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'codex-tweaks',
		repo: 'codex-tweaks',
	},
	urls: [
		'https://github.com/codex-tweaks/codex-tweaks/releases/download/v{version}/Codex-Tweaks-v{version}-windows-Setup-x86_64.exe',
		'https://github.com/codex-tweaks/codex-tweaks/releases/download/v{version}/Codex-Tweaks-v{version}-windows-Setup-arm64.exe',
	],
});
