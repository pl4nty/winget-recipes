export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://mediamanagerpc.vzw.com/pc-software/vzcloud/pc/pc-vzcloud-install.msi'],
	state: {
		source: 'response-header',
		url: 'https://mediamanagerpc.vzw.com/pc-software/vzcloud/pc/pc-vzcloud-install.msi',
		header: 'etag',
	},
	replace: true,
});
