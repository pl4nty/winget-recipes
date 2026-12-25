export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'argorar',
		repo: 'WebMConverter',
		method: 'api-sort',
		assetRegex: /^(?:WebMConverter\-\d+\.\d+\.\d+\.zip)$/i,
	},
});
