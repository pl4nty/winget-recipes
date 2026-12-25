export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'visit-dav',
		repo: 'visit',
		method: 'api-sort',
		perPage: 100,
		tagRegex: /^v?(?=\d)/,
		assetRegex: /^visit[\w.+-]+_x64\.exe$/i,
	},
});
