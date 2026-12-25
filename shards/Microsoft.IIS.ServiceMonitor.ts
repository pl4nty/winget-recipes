export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'IIS.ServiceMonitor',
	},
	urls: [
		'https://github.com/microsoft/IIS.ServiceMonitor/releases/download/v{version}/ServiceMonitor.exe',
	],
});
