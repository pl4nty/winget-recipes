export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://secure.superantispyware.com/SUPERAntiSpyware.exe'],
	state: {
		source: 'response-header',
		url: 'https://secure.superantispyware.com/SUPERAntiSpyware.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.superantispyware.com/producthistory.html?id=SUPERANTISPYWAREFREE',
	},
});
