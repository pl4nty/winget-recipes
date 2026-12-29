export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'willnewii',
		repo: 'qiniuClient',
		method: 'api-sort',
		assetRegex: /\.exe$/i,
	},
});
