export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://qq.pinyin.cn/',
		regex: /版本：(?<version>\d+\.\d+)\.(?<build>[\d.]+)/i,
	},
	urls: ['https://ime.sogoucdn.com/QQPinyin_Setup_{version}.{captures.build}.exe'],
});
