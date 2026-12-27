export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'touchHLE',
		repo: 'touchHLE',
		method: 'api-sort',
		perPage: 100,
		tagRegex: /^v?(?=\d)/,
		assetRegex: /^touchHLE_v[\w.+-]+_Windows_x86_64\.zip$/i,
	},
});
