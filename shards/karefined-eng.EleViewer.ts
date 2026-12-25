export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'karefined-eng',
		repo: 'eleviewer',
	},
	urls: [
		{
			url: 'https://github.com/karefined-eng/eleviewer/releases/download/{github.rawTag}/EleViewer_Setup_v{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
