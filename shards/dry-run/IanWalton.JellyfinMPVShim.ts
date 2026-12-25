export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jellyfin',
		repo: 'jellyfin-mpv-shim',
	},
	urls: [
		'https://github.com/jellyfin/jellyfin-mpv-shim/releases/download/v{version}/jellyfin-mpv-shim_{version}_installer.exe',
	],
});
