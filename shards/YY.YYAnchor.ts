export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.yy.com/yyweb/download/getLink?id=144&v=1',
		regex: /\/client\/yyanchor\/(?<version>\d+(?:\.\d+)+)\/YYAnchorSetup_official-/i,
	},
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://yydl.yy.com/client/yyanchor/{version}/YYAnchorSetup_official-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
