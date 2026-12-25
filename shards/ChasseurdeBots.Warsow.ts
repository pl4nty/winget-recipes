export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://warsow.net/bundles/client.bundle.js',
		regex: /warsow\.net\/warsow-(\d+(?:\.\d+)+)-setup\.exe/i,
	},
	urls: [
		{
			url: 'https://warsow.net/warsow-{version}-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
