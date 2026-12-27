export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Sandip124',
		repo: 'BatteryNotifier',
		method: 'api-sort',
	},
	urls: [
		'https://github.com/Sandip124/BatteryNotifier/releases/download/v{version}/BatteryNotifier-win-Setup-win-x64.exe',
		'https://github.com/Sandip124/BatteryNotifier/releases/download/v{version}/BatteryNotifier-win-Setup-win-arm64.exe',
	],
});
