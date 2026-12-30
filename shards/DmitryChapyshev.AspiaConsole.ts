export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dchapyshev',
		repo: 'aspia',
		method: 'api-sort',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex:
			/^(?:aspia-console-\d+(?:[._]\d+)*-x86\.msi|aspia-console-\d+(?:[._]\d+)*-x86_64\.msi)$/i,
		perPage: 100,
	},
});
