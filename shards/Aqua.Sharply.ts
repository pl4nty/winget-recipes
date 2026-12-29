export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://aqua-apps.net/en/sharply/',
		regex: /Sharply_(\d+(?:\.\d+)+)_x64-setup\.exe/i,
	},
	urls: ['https://dl.aqua-apps.net/sharply/Sharply_{version}_x64-setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://aqua-apps.net/en/sharply/changelog/',
	},
});
