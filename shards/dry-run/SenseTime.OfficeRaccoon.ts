export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sta-volc.xiaohuanxiong.com/office-agent/win/latest.yml',
		regex: /商汤小浣熊-(\d+(?:\.\d+)+)-x64\.exe/i,
	},
	urls: ['https://sta-volc.xiaohuanxiong.com/office-agent/win/商汤小浣熊-{version}-x64.exe'],
});
