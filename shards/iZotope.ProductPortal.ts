export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.izotope.com/in-app/pp/download/pc'],
		regex: /\/iZotope_Product_Portal_v(\d+(?:_\d+)+)\.exe/i,
	},
	version: '{version|_|.}',
	urls: [
		{
			url: 'https://downloads.izotope.com/product_download/iZotope_Product_Portal_v{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
