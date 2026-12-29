export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://core.eagle.cool/check-for-update',
		regex: /Eagle-(\d+(?:[._]\d+)+)-x64-build23\.exe/i,
	},
	urls: [
		'https://r2-app.eagle.cool/releases/Eagle-{version}-x64-build23.exe',
		'https://eaglefile.oss-cn-shenzhen.aliyuncs.com/releases/Eagle-{version}-x64-build23.exe',
	],
});
