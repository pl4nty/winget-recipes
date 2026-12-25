export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Gouryella',
		repo: 'drip',
		method: 'api-sort',
		assetRegex: /-windows-(amd64|arm64)\.exe$/i,
	},
});
