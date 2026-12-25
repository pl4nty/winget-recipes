export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ElektroStudios',
		repo: 'Easy-Link-File-Viewer',
	},
	urls: [
		{
			url: 'https://github.com/ElektroStudios/Easy-Link-File-Viewer/releases/download/{github.rawTag}/Easy.Link.File.Viewer.{version}.zip',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
