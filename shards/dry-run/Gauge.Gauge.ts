export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'getgauge',
		repo: 'gauge',
	},
	urls: [
		'https://github.com/getgauge/gauge/releases/download/v{version}/gauge-{version}-windows.x86.zip',
		'https://github.com/getgauge/gauge/releases/download/v{version}/gauge-{version}-windows.x86_64.zip',
		'https://github.com/getgauge/gauge/releases/download/v{version}/gauge-{version}-windows.x86.exe',
		'https://github.com/getgauge/gauge/releases/download/v{version}/gauge-{version}-windows.x86_64.exe',
	],
});
