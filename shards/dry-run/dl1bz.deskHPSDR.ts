export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dl1bz',
		repo: 'deskhpsdr',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
