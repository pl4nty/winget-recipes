export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JustinNguyen9979',
		repo: 'YTDown',
		method: 'api-sort',
		perPage: 100,
		assetRegex: /^YTDown-.*-Windows-Setup\.exe$/i,
	},
});
