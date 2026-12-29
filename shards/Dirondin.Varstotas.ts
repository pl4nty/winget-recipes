export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dirondin',
		repo: 'varstotas',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^release-(?=\d+(?:[._]\d+)*$)/,
		assetRegex:
			/^(?:Varstotas-\d+(?:[._]\d+)*-windows-x86_64-setup\.exe|Varstotas-\d+(?:[._]\d+)*-windows-aarch64-setup\.exe)$/i,
		perPage: 100,
	},
});
