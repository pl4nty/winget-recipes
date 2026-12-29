export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.volcengine.com/docs/6349/152742',
		regex: /\*\*\s*\|\*\*更新说明\*\*\s*\|\\n\|---\|---\|---\|---\|\\n\|(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://tos-tools.tos-cn-beijing.volces.com/windows/tosutil'],
});
