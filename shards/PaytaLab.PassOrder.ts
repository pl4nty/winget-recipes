export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: [
		{
			url: 'https://d2myxtdr0j6t4e.cloudfront.net/passorderboss_setup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://d2myxtdr0j6t4e.cloudfront.net/passorderboss_setup.exe',
		header: 'etag',
	},
	replace: true,
});
