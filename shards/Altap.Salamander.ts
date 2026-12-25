export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.altap.cz/salamander/downloads/',
		regex: /Version (\d+(?:\.\d+)+) requires Windows/i,
	},
	urls: [
		{
			url: 'https://www.altap.cz/ftp/salamand/as{version|.|}x64.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://www.altap.cz/ftp/salamand/as{version|.|}x86.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
