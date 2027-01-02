export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TechnicalSolutionsForBlind',
		repo: 'Advanced-System-Cleanup-Utility',
		method: 'api-latest',
		assetRegex: /^Advanced_System_Cleanup_Utility_Setup\.exe$/,
	},
});
