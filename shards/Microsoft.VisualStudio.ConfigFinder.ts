export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'VSConfigFinder',
		method: 'api-list',
		kind: 'all',
		assetRegex: /^(?:VSConfigFinder\.exe)$/i,
	},
	version: {
		source: 'file',
	},
});
