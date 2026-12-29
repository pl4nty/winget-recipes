export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://u.tools/download/',
		regex: /download\/uTools-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://open.u-tools.cn/download/uTools-{version}.exe'],
});
