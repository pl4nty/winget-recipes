export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://smartprogram.baidu.com/docs/develop/devtools/history',
		regex: /(?<url>[^"'\s<>]*百度开发者工具-(?<version>\d+(?:\.\d+)+)-x64\.exe)/i,
	},
	urls: ['{captures.url}'],
});
