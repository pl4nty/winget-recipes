export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.eventhelix.com/visualether/download/',
		regex: /downloads\.eventhelix\.com\/visualether\/(\d+(?:\.\d+)+)\/VisualEther-\1-x86_64\.msi/i,
	},
	urls: ['https://downloads.eventhelix.com/visualether/{version}/VisualEther-{version}-x86_64.msi'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.eventhelix.com/visualether/release-notes/',
	},
});
