export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.x-ways.net/winhex/',
		regex: /WinHex (\d+\.\d+)<br/i,
	},
	urls: [
		{
			url: 'https://www.x-ways.net/winhex.zip',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.x-ways.net/winhex/mailings/index.html',
	},
});
