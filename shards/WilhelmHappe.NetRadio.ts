export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.netradio.info/app/',
		regex: /sion_value">(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.netradio.info/download/NetRadioSetup.exe'],
	replace: true,
});
