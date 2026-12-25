export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://delivery-clientinstall.s3.eu-north-1.amazonaws.com/installs/WIN/UnifaunOnlinePrinter64.msi',
	],
	state: {
		source: 'response-header',
		url: 'https://delivery-clientinstall.s3.eu-north-1.amazonaws.com/installs/WIN/UnifaunOnlinePrinter64.msi',
		header: 'etag',
	},
});
