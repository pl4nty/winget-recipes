export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AzmxAI',
		repo: 'kosa8-releases',
		method: 'api-sort',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex:
			/^(?:kosa8_\d+(?:[._]\d+)*_windows_amd64\.zip|kosa8_\d+(?:[._]\d+)*_windows_arm64\.zip)$/i,
		perPage: 100,
	},
});
