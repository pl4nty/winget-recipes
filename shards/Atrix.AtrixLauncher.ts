export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://launch.artix.com/latest/ArtixLauncher_win_x64.exe'],
	state: {
		source: 'response-header',
		url: 'https://launch.artix.com/latest/ArtixLauncher_win_x64.exe',
		header: 'last-modified',
	},
	replace: true,
});
