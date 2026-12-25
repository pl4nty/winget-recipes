export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tanumay-deb',
		repo: 'HyperFetch',
	},
	urls: [
		'https://github.com/tanumay-deb/HyperFetch/releases/download/{github.rawTag}/HyperFetch-{version}-setup.exe',
	],
});
