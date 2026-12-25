export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chaosforgeorg',
		repo: 'drl',
	},
	version: '{version|_|.}',
	urls: [
		'https://github.com/chaosforgeorg/drl/releases/download/{github.rawTag}/drl-{github.rawTag|_|}.exe',
	],
});
