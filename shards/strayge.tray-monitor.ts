export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'strayge',
		repo: 'tray-monitor',
	},
	urls: [
		'https://github.com/strayge/tray-monitor/releases/download/v{version}/tray_monitor_{version}.exe',
	],
});
