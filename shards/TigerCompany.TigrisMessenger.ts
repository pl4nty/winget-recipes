export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.tigrison.com/home',
		regex: /testVersion = '[^']*';\s+prodVersion = '(\d+(?:\.\d+)+)'/i,
	},
	urls: [
		{
			url: 'https://www.tigrison.com/store/messenger/update/packages/{version}/TigrisMessenger-Setup-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
