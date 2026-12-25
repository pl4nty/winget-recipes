export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://wpd.app/',
		regex: /<span id="version">(?<version>\d[^<]*)<\/span>/i,
	},
	urls: [
		{
			url: 'https://wpd.app/get/latest.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
