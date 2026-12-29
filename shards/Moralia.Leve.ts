export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'moraliasp',
		repo: 'leve',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
