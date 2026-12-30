export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'qbittorrent',
		repo: 'qBittorrent',
		method: 'api-sort',
		kind: 'all',
		tagRegex: /^release-(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^qbittorrent_\d+(?:[._]\d+)*_lt20_x64_setup\.exe$/i,
		perPage: 100,
	},
});
