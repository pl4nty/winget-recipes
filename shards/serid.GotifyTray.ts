export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'seird',
		repo: 'gotify-tray',
	},
	urls: [
		{
			url: 'https://github.com/seird/gotify-tray/releases/download/{github.rawTag}/gotify-tray-installer-win.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
