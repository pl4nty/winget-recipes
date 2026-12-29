export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'amit0hx',
		repo: 'network-live-monitor-releases',
	},
	urls: [
		'https://github.com/amit0hx/network-live-monitor-releases/releases/download/v{version}/INSTALL_NETWORK_LIVE_MONITOR_v{version}.exe',
	],
});
