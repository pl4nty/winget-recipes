export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'francescobianco',
		repo: 'pragma-chess',
	},
	urls: [
		'https://github.com/francescobianco/pragma-chess/releases/download/v{version}/PragmaChess-{version}-windows-x64-setup.exe',
	],
});
