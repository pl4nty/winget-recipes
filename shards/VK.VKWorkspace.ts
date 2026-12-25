export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://hb.bizmrg.com/vkteams-www/win/x64/vkworkspace.msi'],
	state: {
		source: 'response-header',
		url: 'https://hb.bizmrg.com/vkteams-www/win/x64/vkworkspace.msi',
		header: 'etag',
	},
	replace: true,
});
