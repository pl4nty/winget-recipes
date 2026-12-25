export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rchase999',
		repo: 'scratchtext',
		method: 'api-latest',
		assetRegex: /^scratchtext\.exe$/i,
	},
});
