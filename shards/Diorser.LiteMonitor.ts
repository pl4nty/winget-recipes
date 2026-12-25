export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Diorser',
		repo: 'LiteMonitor',
	},
	urls: [
		'https://github.com/Diorser/LiteMonitor/releases/download/{github.rawTag}/LiteMonitor_v{version}-win-x64.zip',
	],
});
