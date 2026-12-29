export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://the-sz.com/products/rimhillex/',
		regex: /class="download-link"[^>]*title="Version (?<version>\d+(?:\.\d+)+) &middot;/i,
	},
	urls: ['https://the-sz.com/products/rimhillex/history/{version}/RimhillEx.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://the-sz.com/common/history.php?product=rimhillex',
	},
});
