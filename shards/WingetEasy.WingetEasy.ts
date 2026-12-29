export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'WingetEasy',
		repo: 'WingetEasy',
	},
	urls: [
		'https://github.com/WingetEasy/WingetEasy/releases/download/v{version}/WingetEasy-win-Setup.exe',
	],
});
