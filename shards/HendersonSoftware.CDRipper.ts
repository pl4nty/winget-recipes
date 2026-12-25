export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://readiotvm4.eastus.cloudapp.azure.com/Software/CDRipper.msi'],
	state: {
		source: 'response-header',
		url: 'https://readiotvm4.eastus.cloudapp.azure.com/Software/CDRipper.msi',
		header: 'etag',
	},
	replace: true,
});
