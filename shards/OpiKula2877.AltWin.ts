export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OpiKula2877',
		repo: 'AltWin',
	},
	urls: [
		'https://github.com/OpiKula2877/AltWin/releases/download/v{version}/AltWin-Setup-{version}.exe',
	],
});
