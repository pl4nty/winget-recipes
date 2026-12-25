export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Joey451-OG',
		repo: 'YT-Download',
	},
	urls: [
		{
			url: 'https://github.com/Joey451-OG/YT-Download/releases/download/{github.rawTag}/YT-Download-Installer.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
