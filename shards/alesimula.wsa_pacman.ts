export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'alesimula',
		repo: 'wsa_pacman',
	},
	urls: [
		{
			url: 'https://github.com/alesimula/wsa_pacman/releases/download/{github.rawTag}/WSA-pacman-v{version}-installer.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
