export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'spk-c',
		repo: 'ninfer-all-rtx4090',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^rtx4090-v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^ninfer-windows-x64-cuda12\.9-sm89-f0392a9e27ba\.zip$/i,
		perPage: 100,
	},
});
