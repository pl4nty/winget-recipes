export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://namedaemon.com/download/',
		regex: /NameDaemon_(\d+(?:\.\d+)+)_x64-setup\.exe/i,
	},
	urls: [
		'https://namedaemon.com/wp-content/uploads/nd-downloads/NameDaemon_{version}_x64-setup.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/namedaemon/namedaemon-desktop/blob/main/CHANGELOG.md',
	},
});
