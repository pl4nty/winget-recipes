export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'iwalton3',
		repo: 'plex-mpv-shim',
	},
	urls: [
		{
			url: 'https://github.com/iwalton3/plex-mpv-shim/releases/download/{github.rawTag}/plex-mpv-shim_{version}_installer.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
