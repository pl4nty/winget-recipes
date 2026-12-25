export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'izantech',
		repo: 'winspaces',
	},
	urls: [
		'https://github.com/izantech/winspaces/releases/download/{github.rawTag}/WinSpaces-Setup-x64-{version}.exe',
	],
});
