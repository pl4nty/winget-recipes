export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.pdf-xchange.com/product/pdf-xchange-standard/history',
		regex: /-number="(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://downloads.pdf-xchange.com/{version}/StandardV11.x86.msi',
		'https://downloads.pdf-xchange.com/{version}/StandardV11.x64.msi',
		'https://downloads.pdf-xchange.com/{version}/StandardV11.ARM64.msi',
	],
});
