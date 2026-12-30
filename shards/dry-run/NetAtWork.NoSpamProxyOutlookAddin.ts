export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: [
		'https://service.nospamproxy.de/file/OutlookAddinSetup',
		'https://service.nospamproxy.de/file/OutlookAddinSetupMSI',
	],
});
