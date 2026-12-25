export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'acaudwell',
		repo: 'Gource',
		method: 'api-sort',
		tagRegex: /^gource-(?=\d)/,
		perPage: 100,
		assetRegex: /^gource-[\w.+-]+\.win64-setup\.exe$/i,
	},
});
