export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'terminal',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/microsoft/terminal/releases/download/v{version}/Microsoft.WindowsTerminalPreview_{version}_8wekyb3d8bbwe.msixbundle',
	],
});
