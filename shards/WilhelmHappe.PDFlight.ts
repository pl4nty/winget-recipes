export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.netradio.info/pdf/',
		regex: /sion_value">(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.netradio.info/download/PDFlightSetup.exe'],
	replace: true,
});
