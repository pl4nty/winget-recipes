export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'effeect',
		repo: 'LibreHardwareMonitorCLI',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/effeect/LibreHardwareMonitorCLI/releases/download/{github.rawTag}/LibreMonitor.exe',
	],
});
