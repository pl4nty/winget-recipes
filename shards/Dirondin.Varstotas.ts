export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dirondin',
		repo: 'varstotas',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
