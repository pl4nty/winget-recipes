export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://coderbag.com/product/quickcpu',
		regex: /reVersion":"(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://coderbag.com/assets/downloads/cpm/currentversion/QuickCpuSetup.msi'],
});
