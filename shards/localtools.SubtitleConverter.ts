export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chayprabs',
		repo: 'localtools',
		tagRegex: /^subtitle\-converter\-v/,
		method: 'api-sort',
		assetRegex: /^(?:subtitle\-converter\-\d+\.\d+\.\d+\-windows\-x64\.zip)$/i,
	},
});
