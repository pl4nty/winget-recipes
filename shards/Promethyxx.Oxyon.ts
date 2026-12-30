export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Promethyxx',
		repo: 'oxyon',
		method: 'api-latest',
		assetRegex: /^Oxyon_Win_X64\.exe$/,
	},
});
