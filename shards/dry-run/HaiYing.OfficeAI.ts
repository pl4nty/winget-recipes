export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://www.office-ai.cn/static/introductions/officeai/update-log.html',
		regex: /:\d+,"title":"(\d+(?:\.\d+)+)/i,
	},
	urls: [
		{
			url: 'https://downloadcdn.office-ai.cn/bin/OfficeAI.exe',
			overrides: { Architecture: 'x64' },
		},
	],
});
