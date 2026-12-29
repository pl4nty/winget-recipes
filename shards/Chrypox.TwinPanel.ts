export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'georgeschris01',
		repo: 'TwinPanel',
		method: 'api-sort',
		tagRegex: /^v?(?=\d)/,
		perPage: 100,
	},
	urls: [
		'https://github.com/georgeschris01/TwinPanel/releases/download/v{version}/TwinPanel-Setup-{version}.exe',
	],
});
