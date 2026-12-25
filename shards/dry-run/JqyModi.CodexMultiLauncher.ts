export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JqyModi',
		repo: 'codex-multi-launcher',
	},
	urls: [
		'https://github.com/JqyModi/codex-multi-launcher/releases/download/v{version}/Codex-Profile-Manager-Setup-{version}-x64.exe',
	],
});
