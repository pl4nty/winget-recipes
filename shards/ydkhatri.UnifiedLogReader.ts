export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ydkhatri',
		repo: 'UnifiedLogReader',
		method: 'api-latest',
		assetRegex: /^UnifiedLogReader\.exe$/i,
	},
	version: '{github.title|v|}',
});
