export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://proxyman.io/changelog',
		regex: /\s*Reset\s*🚀","version":"(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://assets.proxyman.com/windows/{version}/build/Proxyman%20Setup%20{version}.exe'],
});
