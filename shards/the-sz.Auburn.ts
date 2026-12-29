export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://the-sz.com/products/auburn/',
		regex: /Product: 'auburn', Link[^>]*title="Version (\d+(?:\.\d+)+) &middot;/i,
	},
	urls: ['https://the-sz.com/products/auburn/history/{version}/AuburnSetup.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://the-sz.com/common/history.php?product=auburn',
	},
});
