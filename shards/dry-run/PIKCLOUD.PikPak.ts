export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.mypikpak.net/desktop/official_PikPak.exe'],
});
