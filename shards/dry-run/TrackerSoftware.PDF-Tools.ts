export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.pdf-xchange.com/products',
		regex: /\s*version:\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://downloads.pdf-xchange.com/{version}/ToolsV11.x86.msi',
		'https://downloads.pdf-xchange.com/{version}/ToolsV11.x64.msi',
		'https://downloads.pdf-xchange.com/{version}/ToolsV11.ARM64.msi',
	],
});
