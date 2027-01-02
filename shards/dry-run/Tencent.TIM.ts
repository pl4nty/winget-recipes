export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://im.qq.com/rainbow/TIMDownload/',
		regex: /(?<url>https:\/\/[^"\s]+\/TIM(?<version>\d+\.\d+\.\d+\.\d+)\.exe)/i,
	},
	urls: ['{captures.url}'],
});
