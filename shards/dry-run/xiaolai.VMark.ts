export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xiaolai',
		repo: 'vmark',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
