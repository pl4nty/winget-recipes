export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'M-Igashi',
		repo: 'headroom',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});
