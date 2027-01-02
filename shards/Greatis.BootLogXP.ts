export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://www.greatis.com/bootlogxp.zip',
			nestedInstallerMatches: ['bootlogxp250.exe'],
		},
	],
	state: {
		source: 'response-header',
		url: 'https://www.greatis.com/bootlogxp.zip',
		header: 'etag',
	},
	replace: true,
});
