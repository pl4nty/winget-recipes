export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BATorrent-app',
		repo: 'BATorrent',
	},
	urls: [
		'https://github.com/BATorrent-app/BATorrent/releases/download/v{version}/BATorrent-setup-x86_64.exe',
	],
});
