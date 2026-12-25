export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://www.softmaker.net/down/softmaker-office-2024-64.msi',
		'https://www.softmaker.net/down/softmaker-office-2024-32.msi',
	],
	state: {
		source: 'response-header',
		url: 'https://www.softmaker.net/down/softmaker-office-2024-64.msi',
		header: 'etag',
	},
	replace: true,
});
