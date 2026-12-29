export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'owasp-amass',
		repo: 'amass',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});
