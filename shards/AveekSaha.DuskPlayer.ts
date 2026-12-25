export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Aveek-Saha',
		repo: 'DuskPlayer',
	},
	urls: [
		'https://github.com/Aveek-Saha/DuskPlayer/releases/download/{github.rawTag}/DuskPlayer-Setup-{version}.exe',
	],
});
