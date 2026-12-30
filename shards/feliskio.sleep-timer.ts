export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'feliskio',
		repo: 'sleep-timer',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^Sleep\.Timer\.Setup\.\d+(?:[._]\d+)*\.exe$/i,
		perPage: 100,
	},
});
