export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.yy.com/yyweb/download/getLink?id=120&v=1',
		regex: /\/4\/setup\/YYSetup-(\d+(?:\.\d+)+)-zh-CN\.exe/i,
	},
	urls: ['https://dl-limit.yystatic.com/4/setup/YYSetup-{version}-zh-CN.exe'],
});
