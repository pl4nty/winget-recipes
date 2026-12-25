export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://content.runescape.com/downloads/windows/RuneScape-Setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://content.runescape.com/downloads/windows/RuneScape-Setup.exe',
		header: 'content-length',
	},
});
