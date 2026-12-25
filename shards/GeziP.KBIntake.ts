export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GeziP',
		repo: 'windows-rightclick-vault-import',
	},
	urls: [
		{
			url: 'https://github.com/GeziP/windows-rightclick-vault-import/releases/download/{github.rawTag}/KBIntake-Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
