export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.yxcal.com/data/downloads.json',
		regex:
			/(?<url>https:\/\/zhcy\.oss-cn-hangzhou\.aliyuncs\.com\/yxcalendar\/yxcalendar_v(?<version>\d+(?:\.\d+)+)_web\.exe)/i,
	},
	urls: ['{captures.url}'],
});
