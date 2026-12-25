export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://amiproconverter.com/release-notes',
		regex: /current public release is <strong[^>]*>(\d+(?:\.\d+)+)<\/strong>/i,
	},
	urls: ['https://pub-c354a4b6c63b4dc594944258c7c26802.r2.dev/AmiProConverter-{version}.msi'],
	releaseNotes: {
		releaseNotesUrl: 'https://amiproconverter.com/release-notes',
	},
});
