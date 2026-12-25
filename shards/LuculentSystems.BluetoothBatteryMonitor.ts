export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.bluetoothgoodies.com/battery-monitor/download/',
		regex: /\/battery-monitor\/files\/BattMonSetup-(?<version>\d+\.\d+\.\d+)\.(?<build>\d+)\.msi/i,
	},
	urls: [
		'https://www.bluetoothgoodies.com/battery-monitor/files/BattMonSetup-{version}.{captures.build}.msi',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.bluetoothgoodies.com/battery-monitor/version-history/',
	},
});
