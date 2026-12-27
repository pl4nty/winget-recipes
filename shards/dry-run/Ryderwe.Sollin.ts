export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Ryderwe',
		repo: 'Sollin-Music-Desktop',
		method: 'api-sort',
		perPage: 100,
		tagRegex: /^v?(?=\d)/,
		assetRegex: /^Sollin\.Setup\.[\w.+-]+\.exe$/i,
	},
});
