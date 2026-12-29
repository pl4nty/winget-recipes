export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://developer.arm.com/-/cdn-downloads/permalink/WindowsPerf/Installer/windowsperf-beta-4.7.0.msi',
		regex: /oductVersion(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://developer.arm.com/-/cdn-downloads/permalink/WindowsPerf/Installer/windowsperf-beta-{version}.msi',
	],
});
