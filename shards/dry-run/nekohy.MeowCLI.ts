export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nekohy',
		repo: 'MeowCLI',
	},
	urls: [
		'https://github.com/nekohy/MeowCLI/releases/download/v{version}/meowcli-windows-amd64.exe',
		'https://github.com/nekohy/MeowCLI/releases/download/v{version}/meowcli-windows-arm64.exe',
	],
});
