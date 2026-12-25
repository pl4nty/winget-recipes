export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xssnick',
		repo: 'TON-Torrent',
	},
	urls: [
		'https://github.com/xssnick/TON-Torrent/releases/download/v{version}/ton-torrent-windows-x64-installer.exe',
	],
});
