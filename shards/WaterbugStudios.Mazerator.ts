export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MazeratorGame',
		repo: 'Mazerator',
		method: 'api-sort',
		kind: 'all',
		assetRegex: /^mazerator-setup-win64\.exe$/i,
		perPage: 100,
	},
});
