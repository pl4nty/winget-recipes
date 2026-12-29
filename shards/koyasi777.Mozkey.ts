export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'koyasi777',
		repo: 'mozkey',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.msi$/i,
	},
});
