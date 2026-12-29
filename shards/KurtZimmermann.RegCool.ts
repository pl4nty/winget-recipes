export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://kurtzimmermann.com/downrc_en.html',
		regex: /Version (?<version>\d+(?:\.\d+)+)/i,
	},
	urls: [
		{
			url: 'https://kurtzimmermann.com/files/RegCool.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://kurtzimmermann.com/downrc_en.html',
	},
	replace: true,
});
