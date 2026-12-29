export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://gitee.com/devcpp/cterm/releases/tag/v4.1.4',
		regex: /v(\d+(?:\.\d+)+)\/CTerm-\d+(?:\.\d+)+\.exe/i,
	},
	urls: ['https://gitee.com/devcpp/cterm/releases/download/v{version}/CTerm-{version}.exe'],
});
