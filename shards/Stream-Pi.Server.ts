export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stream-pi',
		repo: 'server',
		tagRegex: /\.0-EA\+\d+$/,
	},
	urls: [
		'https://github.com/stream-pi/server/releases/download/{github.rawTag}/stream-pi-server-windows-x64-{github.rawTag}-installer.msi',
	],
});
