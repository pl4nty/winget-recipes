export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'keethesh',
		repo: 'roomy-releases',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*-beta\.\d+$)/,
		assetRegex:
			/^(?:Roomy_\d+(?:[._]\d+)*-beta\.\d+_x64-setup\.exe|Roomy_\d+(?:[._]\d+)*-beta\.\d+_arm64-setup\.exe)$/i,
		perPage: 100,
	},
});
