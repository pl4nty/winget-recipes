export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://download.wtfast.com/product/wtfast/index.html'],
		regex: /wtfastsetup\.(\d+(?:\.\d+)+)\.exe$/i,
	},
	version: '{version}.0',
	urls: ['https://download.wtfast.com/product/wtfast/wtfastsetup.{version}.exe'],
});
