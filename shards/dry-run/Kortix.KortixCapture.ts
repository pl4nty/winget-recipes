export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kortix-ai',
		repo: 'CompanyOS',
		method: 'api-sort',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^KortixCapture-v\d+(?:[._]\d+)*-x64\.msi$/i,
		perPage: 100,
	},
});
