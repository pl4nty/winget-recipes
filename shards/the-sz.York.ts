export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://the-sz.com/products/york/',
		regex: /class="download-link"[^>]*title="Version (?<version>\d+(?:\.\d+)+) &middot;/i,
	},
	urls: ['https://the-sz.com/products/york/history/{version}/York.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://the-sz.com/common/history.php?product=york',
	},
});
