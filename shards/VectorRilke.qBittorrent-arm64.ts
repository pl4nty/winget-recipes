export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^qbittorrent_(\d+(?:\.\d+)+)_arm64_static\.exe$/im,
		).groups[0],
	github: {
		owner: 'vectorrilke',
		repo: 'qbittorrent-windows-arm64-native',
		method: 'api-list',
		tagRegex: /-arm64$/,
		perPage: 100,
		assetRegex: /^qbittorrent_[\d.]+_arm64_static\.exe$/i,
	},
});
