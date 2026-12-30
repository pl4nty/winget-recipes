export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mio-proxy',
		repo: 'carton',
	},
	urls: [
		'https://github.com/mio-proxy/carton/releases/download/v{version}/carton-{version}-win-x64-Setup.exe',
		'https://github.com/mio-proxy/carton/releases/download/v{version}/carton-{version}-win-arm64-Setup.exe',
	],
});
