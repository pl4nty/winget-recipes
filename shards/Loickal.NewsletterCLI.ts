export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'loickal',
		repo: 'newsletter-cli',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*-BETA-\d+$)/,
		assetRegex:
			/^(?:newsletter-cli_\d+(?:[._]\d+)*-BETA-\d+_windows_arm64\.zip|newsletter-cli_\d+(?:[._]\d+)*-BETA-\d+_windows_amd64\.zip)$/i,
		perPage: 100,
	},
});
