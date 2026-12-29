export default defineShard({
	strategy: 'github-release',
	version: '{version}.0',
	github: {
		owner: 'ngocnc',
		repo: 'EVKey',
	},
	urls: [
		'https://github.com/ngocnc/EVKey/releases/download/v{version}/EVKey-Setup-{version}.exe',
	],
});
