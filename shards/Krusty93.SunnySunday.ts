export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'krusty93',
		repo: 'relego',
		method: 'api-sort',
		tagRegex: /^cli\/v/,
		perPage: 100,
	},
	urls: [
		'https://github.com/krusty93/relego/releases/download/{github.rawTag}/sunny-{version}-win-x64.exe',
	],
});
