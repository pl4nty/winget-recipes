export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lunasans',
		repo: 'movieshelf-desktop',
	},
	urls: [
		'https://github.com/lunasans/movieshelf-desktop/releases/download/v{version}/MovieShelf-Setup-{version}.exe',
	],
});
