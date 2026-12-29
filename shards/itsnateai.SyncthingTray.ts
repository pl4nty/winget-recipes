export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'itsnateai',
		repo: 'synctray',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
