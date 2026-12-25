export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://codebox.net/pages/bitmeteros-downloads',
		regex: /BitMeter OS v(\d+(?:\.\d+)+) \(stable\)/i,
	},
	urls: ['https://codebox.net/downloads/bitmeteros/{version|.|}/BitMeterOSInstaller.zip'],
});
