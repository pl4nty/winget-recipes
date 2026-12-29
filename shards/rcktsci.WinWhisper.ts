export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rcktsci',
		repo: 'WinWhisper',
	},
	urls: [
		'https://github.com/rcktsci/WinWhisper/releases/download/v{version}/WinWhisper.exe',
	],
});
