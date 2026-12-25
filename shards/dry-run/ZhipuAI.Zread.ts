export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ZreadAI',
		repo: 'zread_cli',
	},
	urls: [
		'https://github.com/ZreadAI/zread_cli/releases/download/v{version}/zread-windows-x64.exe',
		'https://github.com/ZreadAI/zread_cli/releases/download/v{version}/zread-windows-arm64.exe',
	],
});
