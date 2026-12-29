export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'owasp-amass',
		repo: 'amass',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^amass_Windows_amd64\.zip$/i,
		perPage: 100,
	},
});
