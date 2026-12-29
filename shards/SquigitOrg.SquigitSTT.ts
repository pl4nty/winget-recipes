export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'squigit-org',
		repo: 'squigit',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^stt-v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^squigit-stt-win-x64\.zip$/i,
		perPage: 100,
	},
});
