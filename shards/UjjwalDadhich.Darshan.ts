export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Ujjwal-08',
		repo: 'DarshanPlayer',
	},
	urls: [
		'https://github.com/Ujjwal-08/DarshanPlayer/releases/download/v{version}/DarshanPlayer-win-Setup.exe',
	],
});
