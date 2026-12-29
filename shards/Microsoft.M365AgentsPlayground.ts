export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OfficeDev',
		repo: 'microsoft-365-agents-toolkit',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^microsoft-365-agents-playground@/,
		perPage: 100,
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});
