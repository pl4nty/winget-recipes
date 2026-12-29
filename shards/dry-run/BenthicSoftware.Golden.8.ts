export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.benthicsoftware.com/install/golden8.html',
		regex: /"\s*CONTENT="(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.benthicsoftware.com/apps/golden8setup849_32bit.exe',
		'https://www.benthicsoftware.com/apps/golden8setup849_64bit.exe',
	],
});
