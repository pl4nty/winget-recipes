export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://download.iris-instruments.com/Download/MonitoringTerra/SetupMonitoringTerra.exe'],
	state: {
		source: 'response-header',
		url: 'https://download.iris-instruments.com/Download/MonitoringTerra/SetupMonitoringTerra.exe',
		header: 'etag',
	},
	replace: true,
});
