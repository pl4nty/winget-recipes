export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MrErrorSan',
		repo: 'thinkvision-control',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/MrErrorSan/thinkvision-control/releases/download/v{version}/ThinkVisionControl-Setup-{version}.exe',
		'https://github.com/MrErrorSan/thinkvision-control/releases/download/v{version}/ThinkVisionControl-Setup-{version}.exe',
	],
});
