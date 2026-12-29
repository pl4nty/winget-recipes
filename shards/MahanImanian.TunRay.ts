export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Mahan-Imanian',
		repo: 'tunray',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
