export default defineShard({
	strategy: 'github-release',
	version: { source: 'product' },
	github: {
		owner: 'Ombrelin',
		repo: 'plex-rich-presence',
		method: 'api-list',
		kind: 'all',
		assetRegex: /^plex-rich-presence-setup\.exe$/,
	},
});
