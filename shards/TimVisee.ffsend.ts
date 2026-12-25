export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'timvisee',
		repo: 'ffsend',
		assetRegex: /^ffsend-[\w.+-]+-windows-x64-static\.exe$/i,
		method: 'api-sort',
		perPage: 100,
	},
});
