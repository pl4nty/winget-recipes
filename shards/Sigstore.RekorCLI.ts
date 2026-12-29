export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sigstore',
		repo: 'rekor',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
