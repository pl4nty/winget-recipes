export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.qualica.net/en/support/',
		regex: /qualicapatch\.msp<\/a><\/h3>\s*<p><b>[^<]*<\/b><br>Version: (\d+(?:\.\d+)+)/i,
	},
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://www.qualica.net/en/support/downloads/?download=setup',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
});
