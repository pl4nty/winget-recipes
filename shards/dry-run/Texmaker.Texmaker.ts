export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://www.xm1math.net/texmaker/log.html',
		regex: />version\s*\d+\.\d+\.\d+\s*->\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.xm1math.net/texmaker/assets/files/Texmaker_{version}_Win_x64.msi'],
});
