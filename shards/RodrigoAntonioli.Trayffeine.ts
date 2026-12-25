export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rodrigoantonioli',
		repo: 'trayffeine',
	},
	urls: [
		'https://github.com/rodrigoantonioli/trayffeine/releases/download/v{version}/Trayffeine-Setup-{version}.exe',
	],
});
