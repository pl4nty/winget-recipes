export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jimjohnbeebe-jpg',
		repo: 'Wallpaper_Splitter',
	},
	urls: [
		'https://github.com/jimjohnbeebe-jpg/Wallpaper_Splitter/releases/download/v{version}/WallpaperSplitter-{version}.exe',
	],
});
