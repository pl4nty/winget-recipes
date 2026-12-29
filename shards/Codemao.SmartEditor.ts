export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://shequ.codemao.cn/download',
		regex: /\(function\(\)\s*\{\s*l\s*\*=\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://public-static-edu.codemao.cn/matrix/publish/%E6%BA%90%E7%A0%81%E6%99%BA%E9%80%A0%E7%BC%96%E8%BE%91%E5%99%A8-{version}.0.exe',
	],
});
