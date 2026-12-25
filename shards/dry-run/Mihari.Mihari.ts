export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mihari-proxy',
		repo: 'mihari',
	},
	urls: [
		'https://github.com/mihari-proxy/mihari/releases/download/v{version}/mihari-windows-amd64.exe',
		'https://github.com/mihari-proxy/mihari/releases/download/v{version}/mihari-windows-arm64.exe',
	],
});
