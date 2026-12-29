export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.princexml.com/download/17/',
		regex: /prince-(\d+)-win64\.msi/i,
	},
	urls: [
		'https://www.princexml.com/download/prince-{version}-win64.msi',
		'https://www.princexml.com/download/prince-{version}-win-arm64.msi',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.princexml.com/releases/{version}/',
	},
});
