export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://ramensoftware.com/downloads/7tt_setup.exe?changelog',
		regex: /<b>v(?<version>\d+(?:\.\d+)+) \(/i,
	},
	urls: [
		{
			url: 'https://ramensoftware.com/downloads/7tt_setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://ramensoftware.com/downloads/7tt_setup.exe?changelog',
	},
});
