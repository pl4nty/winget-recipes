export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://downloads.codelite.org/',
		regex: /<h2>CodeLite (\d+\.\d+\.\d+)<\/h2>/i,
	},
	urls: ['https://downloads.codelite.org/codelite/{version}/codelite-amd64-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://docs.codelite.org/release_notes/v{version|.|_}/',
	},
});
