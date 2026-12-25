export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'decred',
		repo: 'decred-binaries',
	},
	urls: [
		'https://github.com/decred/decred-binaries/releases/download/v{version}/decrediton-windows-amd64-v{version}.exe',
	],
});
