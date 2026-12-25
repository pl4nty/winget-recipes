export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zephiowl',
		repo: 'Stanlys_Terminal',
	},
	urls: [
		'https://github.com/zephiowl/Stanlys_Terminal/releases/download/{github.rawTag}/Installer_StanlysTerminal_{version}.exe',
	],
});
