export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'matrix-axon',
		repo: 'matrix-axon',
	},
	urls: [
		'https://github.com/matrix-axon/matrix-axon/releases/download/v{version}/Axon_{version}_x64-setup.exe',
	],
});
