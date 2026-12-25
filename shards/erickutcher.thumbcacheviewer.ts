export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'thumbcacheviewer',
		repo: 'thumbcacheviewer',
		method: 'api-sort',
		assetRegex: /^thumbcache_viewer_(?:32|64)\.zip$/i,
	},
});
