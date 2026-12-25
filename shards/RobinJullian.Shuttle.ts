export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ShuttleBrowser',
		repo: 'Shuttle',
	},
	urls: [
		'https://github.com/ShuttleBrowser/Shuttle/releases/download/v{version}/Shuttle-Windows.exe',
	],
});
