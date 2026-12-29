export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'qbittorrent',
		repo: 'qBittorrent',
		tagRegex: /^release-/,
	},
	urls: [
		'https://github.com/qbittorrent/qBittorrent/releases/download/{github.rawTag}/qbittorrent_{version}_x64_setup.exe',
	],
});
