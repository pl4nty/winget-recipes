export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ulyssa',
		repo: 'iamb',
		method: 'api-sort',
		perPage: 100,
		tagRegex: /^v?(?=\d)/,
		assetRegex: /^iamb-x86_64-pc-windows-msvc-binary\.zip$/i,
	},
});
