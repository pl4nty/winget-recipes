export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://www.greatis.com/iqiyi-remover-setup.zip',
			nestedInstallerMatches: ['iqiyi-remover-setup.exe'],
		},
	],
	state: {
		source: 'response-header',
		url: 'https://www.greatis.com/iqiyi-remover-setup.zip',
		header: 'etag',
	},
	replace: true,
});
