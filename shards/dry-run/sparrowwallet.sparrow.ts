export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sparrowwallet',
		repo: 'sparrow',
	},
	urls: [
		'https://github.com/sparrowwallet/sparrow/releases/download/{version}/Sparrow-{version}.msi',
	],
});
