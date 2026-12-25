export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://incontrolphoto.com/download/IccProfileChartPrinterInstaller101.msi'],
	state: {
		source: 'response-header',
		url: 'https://incontrolphoto.com/download/IccProfileChartPrinterInstaller101.msi',
		header: 'etag',
	},
	replace: true,
});
