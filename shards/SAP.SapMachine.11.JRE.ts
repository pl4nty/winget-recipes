export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SAP',
		repo: 'SapMachine',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^sapmachine-(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^sapmachine-jre-\d+(?:[._]\d+)*_windows-x64_bin\.msi$/i,
		perPage: 100,
	},
});
