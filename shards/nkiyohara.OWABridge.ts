export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nkiyohara',
		repo: 'owa-bridge',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});
