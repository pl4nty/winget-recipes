export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'winpython',
		repo: 'winpython',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
