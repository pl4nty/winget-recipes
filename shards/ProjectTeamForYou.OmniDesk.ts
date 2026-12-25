export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'projectteamforyou',
		repo: 'omnidesk-desktop',
	},
	urls: [
		{
			url: 'https://github.com/projectteamforyou/omnidesk-desktop/releases/download/{github.rawTag}/OmniDesk-Windows-Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
