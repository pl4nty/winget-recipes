export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wachirawit-kaewdang',
		repo: 'battery-tray',
	},
	urls: [
		'https://github.com/wachirawit-kaewdang/battery-tray/releases/download/v{version}/BatteryTray-{version}-setup.exe',
	],
});
