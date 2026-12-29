export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.benthicsoftware.com/install/goldsqall2-64.htm',
		regex: /"\s*CONTENT="(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.benthicsoftware.com/apps/goldsqall2setup246_32bit.exe',
		'https://www.benthicsoftware.com/apps/goldsqall2setup246_64bit.exe',
	],
});
