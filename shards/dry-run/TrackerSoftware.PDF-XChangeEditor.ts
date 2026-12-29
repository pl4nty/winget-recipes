export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.pdf-xchange.com/product/pdf-xchange-editor/history',
		regex: /-number="(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://downloads.pdf-xchange.com/{version}/EditorV11.x86.msi',
		'https://downloads.pdf-xchange.com/{version}/EditorV11.x64.msi',
		'https://downloads.pdf-xchange.com/{version}/EditorV11.ARM64.msi',
	],
});
