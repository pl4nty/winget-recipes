export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://www.softmaker.net/down/softmaker-office-nx-32.msi',
		'https://www.softmaker.net/down/softmaker-office-nx-64.msi',
	],
	state: {
		source: 'response-header',
		url: 'https://www.softmaker.net/down/softmaker-office-nx-32.msi',
		header: 'etag',
	},
	replace: true,
});
