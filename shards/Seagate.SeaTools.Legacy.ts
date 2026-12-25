export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://www.seagate.com/files/old-support-files/seatools/SeaToolsforWindowsSetup.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.seagate.com/files/old-support-files/seatools/SeaToolsforWindowsSetup.exe',
		header: 'content-length',
	},
	replace: true,
});
