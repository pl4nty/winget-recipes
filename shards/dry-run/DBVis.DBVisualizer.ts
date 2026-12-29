export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.dbvis.com/releasenotes/',
		regex: /"\s*id="v(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.dbvis.com/product_download/dbvis-{version}/media/dbvis_windows-x64_{version|.|_}_jre.exe',
		'https://www.dbvis.com/product_download/dbvis-{version}/media/dbvis_windows-arm64_{version|.|_}_jre.exe',
	],
});
