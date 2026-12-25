export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://browser.360.cn/browser_download_link.js',
		regex: /EEX:\s*'(?<url>[^']*_(?<version>\d+(?:\.\d+){3})[_.][^']*)'/i,
	},
	urls: ['{captures.url}'],
});
