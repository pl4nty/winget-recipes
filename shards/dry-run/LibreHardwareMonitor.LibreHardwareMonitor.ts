export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LibreHardwareMonitor',
		repo: 'LibreHardwareMonitor',
	},
	urls: [
		'https://github.com/LibreHardwareMonitor/LibreHardwareMonitor/releases/download/v{version}/LibreHardwareMonitor.zip',
	],
});
