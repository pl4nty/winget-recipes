export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://bridge.cristianjm.com/',
		regex: /eVersion":\s*"(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://bridge.cristianjm.com/releases/v{version}/Bentian-Setup-v{version}.exe'],
});
