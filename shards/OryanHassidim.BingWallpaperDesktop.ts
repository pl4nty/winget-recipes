export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Oryan-Hassidim',
		repo: 'BingWallpaperDesktop',
	},
	urls: [
		'https://github.com/Oryan-Hassidim/BingWallpaperDesktop/releases/download/v{version}/BingWallpaperDesktop.exe',
	],
});
