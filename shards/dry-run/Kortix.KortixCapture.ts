export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kortix-ai',
		repo: 'CompanyOS',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.msi$/i,
	},
});
