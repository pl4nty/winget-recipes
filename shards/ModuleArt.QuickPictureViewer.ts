export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ModuleArt',
		repo: 'quick-picture-viewer',
	},
	urls: [
		{
			url: 'https://github.com/ModuleArt/quick-picture-viewer/releases/download/{github.rawTag}/QuickPictureViewer-Setup.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
