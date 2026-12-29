export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.weiyun.com/download.html',
		regex: /(?<link>https?:[^"'\s<>]*?WeiyunSyncInstall_Beta_[\d._-]+_r\d+\.exe)/i,
	},
	urls: ['{captures.link}'],
});
