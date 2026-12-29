export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'codeany-ai',
		repo: 'codeany',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
