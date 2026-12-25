export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'docker',
		repo: 'model-runner',
		tagRegex: /^dmr\-v/,
		method: 'api-sort',
		assetRegex: /^(?:dmr\-windows\-amd64\.zip)$/i,
	},
});
