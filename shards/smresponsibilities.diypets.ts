export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'smresponsibilities',
		repo: 'diypets',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});
