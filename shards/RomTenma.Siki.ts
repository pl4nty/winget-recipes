export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sikiapp.net/',
		regex: /\/archives\/(?<version>\d+(?:\.\d+)+)\/SikiSetup-\k<version>\.exe/i,
	},
	urls: [
		{
			url: 'https://sikiapp.net/archives/{version}/SikiSetup-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
