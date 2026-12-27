export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://support.creative.com/Products/ProductDetails.aspx?prodID=23691',
		regex: /CreativeAppSetup_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://files.creative.com/creative/bin/apps/swureleases/win/creativeapp/release/CreativeAppSetup_{version}.exe',
	],
});
