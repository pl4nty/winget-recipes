export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://gloopprogramming.weebly.com/uploads/1/8/3/0/18300541/gloop.zip',
			nestedInstallerMatches: ['GLOOP.exe'],
		},
	],
	state: {
		source: 'response-header',
		url: 'https://gloopprogramming.weebly.com/uploads/1/8/3/0/18300541/gloop.zip',
		header: 'etag',
	},
	replace: true,
});
