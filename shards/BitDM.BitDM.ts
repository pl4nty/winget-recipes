export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Henner4746',
		repo: 'BitDM',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
