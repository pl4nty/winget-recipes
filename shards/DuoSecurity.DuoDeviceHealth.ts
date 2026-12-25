export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://duo.com/docs/checksums',
		regex: /DuoDeviceHealth-(?<version>\d+\.\d+\.\d+)\.msi/i,
	},
	version: '{version}.0',
	urls: ['https://dl.duosecurity.com/DuoDeviceHealth-{version}.msi'],
});
