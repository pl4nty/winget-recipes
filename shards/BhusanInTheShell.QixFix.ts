export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BhusanInTheShell',
		repo: 'qixfix',
	},
	urls: [
		'https://github.com/BhusanInTheShell/qixfix/releases/download/{github.rawTag}/qixfix-win-x64.zip',
	],
});
