export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://leonflix.net/',
		regex: /Downloads \(Beta (?<version>\d+(?:\.\d+)+)\)/i,
	},
	urls: ['https://leonflix.net/downloads/Leonflix-Installer.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://leonflix.net/',
	},
});
