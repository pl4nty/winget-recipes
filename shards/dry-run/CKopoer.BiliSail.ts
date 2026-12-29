export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'display',
	},
	github: {
		owner: 'CKopoer',
		repo: 'BiliSail',
		method: 'api-latest',
		assetRegex: /^BiliSail-[\d.]+\+\d+-windows-x64\.msi$/i,
	},
});
