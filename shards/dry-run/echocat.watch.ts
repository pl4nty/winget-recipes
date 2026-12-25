export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'echocat',
		repo: 'watch',
	},
	urls: [
		'https://github.com/echocat/watch/releases/download/v{version}/watch-windows-386.exe',
		'https://github.com/echocat/watch/releases/download/v{version}/watch-windows-arm64.exe',
		'https://github.com/echocat/watch/releases/download/v{version}/watch-windows-amd64.exe',
	],
});
