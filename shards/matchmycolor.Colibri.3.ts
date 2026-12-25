export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.datacolor.com/business-solutions/customer-support/colibri-software-downloads/',
		regex: /cdn\.matchmycolor\.com\/downloads\/ColibriInstaller_(3\.\d+\.\d+\.\d+)\.exe/i,
	},
	urls: [
		{
			url: 'https://cdn.matchmycolor.com/downloads/ColibriInstaller_{version}.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
