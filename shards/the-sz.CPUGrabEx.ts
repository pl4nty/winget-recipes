export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://the-sz.com/products/cpugrabex/',
		regex: /Product: 'cpugrabex', Link[^>]*title="Version (\d+(?:\.\d+)+) &middot;/i,
	},
	urls: ['https://the-sz.com/products/cpugrabex/history/{version}/CPUGrabEx.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://the-sz.com/common/history.php?product=cpugrabex',
	},
});
