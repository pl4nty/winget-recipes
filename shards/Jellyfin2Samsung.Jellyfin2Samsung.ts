export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Jellyfin2Samsung',
		repo: 'Samsung-Jellyfin-Installer',
		method: 'api-sort',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^Jellyfin2Samsung-v\d+(?:[._]\d+)*-win-x64\.msi$/i,
		perPage: 100,
	},
});
