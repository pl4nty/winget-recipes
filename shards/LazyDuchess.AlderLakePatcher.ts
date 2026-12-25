export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LazyDuchess',
		repo: 'AlderLakePatcher',
	},
	urls: [
		'https://github.com/LazyDuchess/AlderLakePatcher/releases/download/{github.rawTag}/AlderLakePatch.zip',
	],
});
