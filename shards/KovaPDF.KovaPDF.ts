export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://api.kovapdf.com/api/desktop/config',
		regex: /kovaPDF-Setup-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://downloads.kovapdf.com/desktop/{version}/kovaPDF-Setup-{version}.exe'],
	releaseNotes: { releaseNotesUrl: 'https://www.kovapdf.com/desktop-app?v={version}' },
});
