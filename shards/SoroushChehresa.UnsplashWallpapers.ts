export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'soroushchehresa',
		repo: 'unsplash-wallpapers',
	},
	urls: [
		'https://github.com/soroushchehresa/unsplash-wallpapers/releases/download/v{version}/Unsplash-Wallpapers-Setup-{version}.exe',
	],
});
