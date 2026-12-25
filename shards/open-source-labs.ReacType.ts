export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'open-source-labs',
		repo: 'ReacType',
		method: 'api-sort',
		assetRegex: /\.(?:msi|exe)$/i,
		perPage: 100,
	},
});
