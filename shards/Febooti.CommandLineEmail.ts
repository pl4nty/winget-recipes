export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.febooti.com/downloads/command-line-email/',
		regex: /Free trial v(\d+(?:\.\d+)+)/i,
	},
	urls: [
		{
			url: 'https://x.febooti.com/downloads/files/febootimail{version|.|}.msi',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://x.febooti.com/downloads/files/febootimail{version|.|}-x64.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.febooti.com/products/command-line-email/history/',
	},
});
