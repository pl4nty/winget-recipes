export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'oldcai',
		repo: 'LazyTyper-releases',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
