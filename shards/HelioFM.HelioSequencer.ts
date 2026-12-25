export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://helio.fm/',
		regex: /https:\/\/ci\.helio\.fm\/helio\-(\d+(?:\.\d+)+)\-x32\.zip/i,
	},
	urls: [
		{
			url: 'https://ci.helio.fm/helio-{version}-x32.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://ci.helio.fm/helio-{version}-x64.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://ci.helio.fm/helio-{version}.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
