export default defineShard({
	strategy: 'page-match',
	version: '{version|_|.}',
	pageMatch: {
		url: 'https://www.pencil9.com/harmony-download.html',
		regex: /harmony\/HarmonyAutodeskPlugins_(\d+(?:_\d+)+)\.msi/i,
	},
	urls: ['https://www.pencil9.com/products/harmony/HarmonyAutodeskPlugins_{version}.msi'],
});
