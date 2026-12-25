export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.saharlow.com/technology/sigmira/index.htm',
		regex: /sigtools_(\d+r\d+)_installer\.exe/i,
	},
	urls: ['https://www.saharlow.com/technology/sigtools_{version}_installer.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.saharlow.com/technology/sigmira/index.htm',
	},
});
