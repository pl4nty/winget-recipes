export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://dl.movavi.com/content/wi/resources/release/movavi/vs/vs_win_x64/resources/config.json',
		path: 'data.Product.version.DefaultValue',
	},
	urls: ['https://dl.movavi.com/releases/vs/win/x86_64/{version|.|-}/MovaviHubWI.exe'],
});
