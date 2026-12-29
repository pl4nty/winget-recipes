export default defineShard({
	strategy: 'github-release',
	version: ({ github }) => github.rawTag,
	github: {
		owner: 'prayag17',
		repo: 'Blink',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*-alpha\d+$)/,
		assetRegex: /^Blink_\d+(?:[._]\d+)*-alpha\.4_x64-setup\.exe$/i,
		perPage: 100,
	},
});
