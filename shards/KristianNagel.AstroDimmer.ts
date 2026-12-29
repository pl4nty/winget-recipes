export default defineShard({
	strategy: 'github-release',
	version: '{version}.0',
	github: {
		owner: 'thenail',
		repo: 'astrodimmer',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex:
			/^(?:AstroDimmer-setup-\d+(?:[._]\d+)*\.0\.exe|AstroDimmer-setup-ARM64-\d+(?:[._]\d+)*\.0\.exe)$/i,
		perPage: 100,
	},
});
