export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'comiccatcher',
		repo: 'comiccatcher',
	},
	urls: [
		'https://github.com/comiccatcher/comiccatcher/releases/download/{github.rawTag}/ComicCatcher-{version}.msi',
	],
});
