export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Chia-Network',
		repo: 'chiavdf',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
