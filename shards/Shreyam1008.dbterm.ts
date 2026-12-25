export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'shreyam1008',
		repo: 'dbterm',
	},
	urls: [
		'https://github.com/shreyam1008/dbterm/releases/download/{github.rawTag}/dbterm-windows-amd64.exe',
		'https://github.com/shreyam1008/dbterm/releases/download/{github.rawTag}/dbterm-windows-arm64.exe',
	],
});
