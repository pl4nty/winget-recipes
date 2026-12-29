export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BeetleBot',
		repo: 'FountTUI',
	},
	urls: [
		'https://github.com/BeetleBot/FountTUI/releases/download/v{version}/Fount-Windows-Installer.msi',
	],
});
