export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BinaryFetch-CLI',
		repo: 'BinaryFetch',
	},
	urls: [
		'https://github.com/BinaryFetch-CLI/BinaryFetch/releases/download/{github.rawTag}/BinaryFetch-{github.rawTag}-Setup.exe',
	],
});
