export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://hudong.alicdn.com/api/data/v2/f11f572338d74092b8d87bf32791bbc0.js',
		regex: /"end":"Windows端","diaryList":\[\{"versionTitle":"[^"]*?(\d+\.\d+\.\d+N)"/i,
	},
	urls: [
		'https://download.alicdn.com/wangwang/qianniu_({version}).exe',
		'https://download.alicdn.com/wangwang/qianniu_({version})_64.exe',
	],
});
