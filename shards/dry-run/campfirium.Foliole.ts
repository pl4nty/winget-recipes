export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'campfirium',
		repo: 'foliole',
		method: 'api-sort',
		perPage: 100,
		assetRegex: /-Windows-x64-[\d.]+\.exe$/i,
	},
});
