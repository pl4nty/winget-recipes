export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'FredrikBorgstrom',
		repo: 'moviecat',
	},
	urls: [
		'https://github.com/FredrikBorgstrom/moviecat/releases/download/v{version}/MovieCat-windows-x64-setup.exe',
	],
});
