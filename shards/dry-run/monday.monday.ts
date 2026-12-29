export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://monday.com/monday-win-latest.exe', 'https://monday.com/monday-msi-latest.msi'],
});
