export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'runletapp',
		repo: 'runlet',
	},
	urls: [
		'https://github.com/runletapp/runlet/releases/download/{github.rawTag}/runlet_{version}_amd64.exe',
	],
});
