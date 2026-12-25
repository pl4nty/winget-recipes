export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'v2matosevic',
		repo: 'WinSnipper',
	},
	urls: [
		'https://github.com/v2matosevic/WinSnipper/releases/download/{github.rawTag}/WinSnipper.exe',
	],
});
