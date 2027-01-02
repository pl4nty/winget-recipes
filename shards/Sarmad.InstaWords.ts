export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sarmadiq9090-coder',
		repo: 'tafket',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
