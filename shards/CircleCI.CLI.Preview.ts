export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CircleCI-Public',
		repo: 'circleci-cli',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*-pre$)/,
		assetRegex:
			/^(?:circleci-cli_\d+(?:[._]\d+)*-pre_windows_arm64\.zip|circleci-cli_\d+(?:[._]\d+)*-pre_windows_amd64\.zip)$/i,
		perPage: 100,
	},
});
