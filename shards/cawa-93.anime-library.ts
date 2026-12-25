export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cawa-93',
		repo: 'anime-library',
	},
	urls: [
		'https://github.com/cawa-93/anime-library/releases/download/{github.rawTag}/anime-library-Setup-{version}.exe',
	],
});
