export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://download.kde.org/stable/amarok/2.8.0/win32/',
		regex: /amarok-x86-setup-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://download.kde.org/stable/amarok/{version}/win32/amarok-x86-setup-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://amarok.kde.org/',
	},
});
