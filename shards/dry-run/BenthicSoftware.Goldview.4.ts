export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.benthicsoftware.com/install/goldview.htm',
		regex: /"\s*CONTENT="(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.benthicsoftware.com/apps/goldview4setup420_32bit.exe',
		'https://www.benthicsoftware.com/apps/goldview4setup420_64bit.exe',
	],
});
