export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://q.qq.com/wiki/tools/devtool/stable.html',
		regex: /qq_devtools_(\d+(?:\.\d+)+)_x64\.exe/i,
	},
	urls: ['https://miniapp.gtimg.cn/qqdevtools/online/qq_devtools_{version}_x64.exe'],
});
