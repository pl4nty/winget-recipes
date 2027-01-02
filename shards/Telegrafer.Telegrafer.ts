export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Timo-Weike',
		repo: 'Telegrafer',
		method: 'api-sort',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^Telegrafer\.WindowsInstaller\.msi$/i,
		perPage: 100,
	},
});
