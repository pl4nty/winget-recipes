export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jamesccupps',
		repo: 'UnifiStockWatcher',
	},
	urls: [
		'https://github.com/jamesccupps/UnifiStockWatcher/releases/download/v{version}/UnifiStockWatcher-Setup.exe',
	],
});
