export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bloomrpc',
		repo: 'bloomrpc',
	},
	urls: [
		'https://github.com/bloomrpc/bloomrpc/releases/download/{github.rawTag}/BloomRPC-Setup-{version}.exe',
	],
});
