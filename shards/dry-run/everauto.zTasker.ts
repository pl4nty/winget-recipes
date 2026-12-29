export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.everauto.net/',
		regex: /down\/zTasker_(\d+(?:\.\d+)+)_Setup\.exe/i,
	},
	urls: ['https://www.everauto.net/down/zTasker_{version}_Setup.exe'],
});
