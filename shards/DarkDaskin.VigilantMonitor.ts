export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DarkDaskin',
		repo: 'VigilantMonitor',
	},
	version: '{version}.0',
	urls: [
		'https://github.com/DarkDaskin/VigilantMonitor/releases/download/{github.rawTag}/VigilantMonitorSetup_ARM64.msi',
		'https://github.com/DarkDaskin/VigilantMonitor/releases/download/{github.rawTag}/VigilantMonitorSetup_x64.msi',
		'https://github.com/DarkDaskin/VigilantMonitor/releases/download/{github.rawTag}/VigilantMonitorSetup_x86.msi',
	],
});
