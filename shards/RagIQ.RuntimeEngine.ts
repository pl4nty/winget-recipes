export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kchandrakkdi-sudo',
		repo: 'RagIQ-RuntimeEngine',
		method: 'api-latest',
		assetRegex: /^RagIQ-RuntimeEngine\.zip$/i,
	},
});
