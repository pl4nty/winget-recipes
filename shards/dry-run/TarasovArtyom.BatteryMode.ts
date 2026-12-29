export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tarcode-apps',
		repo: 'BatteryMode',
	},
	urls: [
		'https://github.com/tarcode-apps/BatteryMode/releases/download/v{version}/BatteryModeInstaller32.exe',
		'https://github.com/tarcode-apps/BatteryMode/releases/download/v{version}/BatteryModeInstaller64.exe',
	],
});
