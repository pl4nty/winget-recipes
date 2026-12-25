export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://uniqkey-desktop-production.s3.eu-central-1.amazonaws.com/uniqkey-desktop-production.msi',
	],
	state: {
		source: 'response-header',
		url: 'https://uniqkey-desktop-production.s3.eu-central-1.amazonaws.com/uniqkey-desktop-production.msi',
		header: 'etag',
	},
	replace: true,
});
