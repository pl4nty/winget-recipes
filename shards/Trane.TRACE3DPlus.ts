export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.trane.com/commercial/north-america/us/en/products-systems/design-and-analysis-tools/trane-design-tools/trace-3d-plus.html',
		regex: /\s*VentilationLibraries\s*for\s*Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.trane.com/content/dam/Trane/Commercial/software/trace-3d-plus/TRACE3dplus_{version|.|}.exe',
	],
});
