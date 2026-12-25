export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'D4koon',
		repo: 'WhatsappTray',
	},
	version: '{version}.0',
	urls: [
		{
			url: 'https://github.com/D4koon/WhatsappTray/releases/download/{github.rawTag}/WhatsappTrayV{version}.0.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
