export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'perritodeck',
		repo: 'perritodeck',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
