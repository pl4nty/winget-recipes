export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'obsproject',
		repo: 'obs-amd-encoder',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
