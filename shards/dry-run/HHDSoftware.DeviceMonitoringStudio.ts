export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://hhdsoftware.com/device-monitoring-studio/history',
		regex: />\s*<span>(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://hhdsoftware.com/download/device-monitoring-studio.exe',
		'https://hhdsoftware.com/download/device-monitoring-studio-arm64.exe',
	],
});
