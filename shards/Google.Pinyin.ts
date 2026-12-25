export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://dl.google.com/pinyin/v2/GooglePinyinInstaller.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://dl.google.com/pinyin/v2/GooglePinyinInstaller.exe',
		header: 'etag',
	},
	replace: true,
});
