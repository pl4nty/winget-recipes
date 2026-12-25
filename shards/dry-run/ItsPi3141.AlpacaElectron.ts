export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ItsPi3141',
		repo: 'alpaca-electron',
	},
	urls: [
		'https://github.com/ItsPi3141/alpaca-electron/releases/download/v{version}/Alpaca-Electron-win-x64-v{version}.exe',
	],
});
