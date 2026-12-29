export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'display',
	},
	github: {
		owner: 'BuilderIO',
		repo: 'native-app-distribution',
		method: 'api-latest',
		assetRegex: /^(?:Builder\.io-[\d.]+-arm64\.msi|Builder\.io-[\d.]+-x64\.msi)$/i,
	},
});
