export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://awacut.com/en/changelog/',
		regex: /AwaCut_(\d+(?:\.\d+)+)_x64-setup\.exe/i,
	},
	urls: ['https://dl.awacut.com/releases/{version}/AwaCut_{version}_x64-setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://awacut.com/en/changelog/',
	},
});
