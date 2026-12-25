export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://the-sz.com/products/yale/',
		regex: /class="download-link"[^>]*title="Version (?<version>\d+(?:\.\d+)+) &middot;/i,
	},
	urls: ['https://the-sz.com/products/yale/history/{version}/Yale.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://the-sz.com/common/history.php?product=yale',
	},
});
