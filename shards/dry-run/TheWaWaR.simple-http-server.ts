export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TheWaWaR',
		repo: 'simple-http-server',
	},
	urls: [
		'https://github.com/TheWaWaR/simple-http-server/releases/download/v{version}/x86_64-pc-windows-msvc-simple-http-server.exe',
	],
});
