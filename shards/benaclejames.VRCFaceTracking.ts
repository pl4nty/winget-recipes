export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'benaclejames',
		repo: 'VRCFaceTracking',
		method: 'api-sort',
		assetRegex: /\.msix$/i,
		perPage: 100,
	},
});
