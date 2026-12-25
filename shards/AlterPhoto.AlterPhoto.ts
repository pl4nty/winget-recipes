export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.alterphoto.net/download.html',
		regex: /data-testid="current-version">Version (\d+(?:\.\d+)+)</i,
	},
	urls: [
		{
			url: 'https://www.alterphoto.net/download/alterphoto.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.alterphoto.net/download.html',
	},
});
