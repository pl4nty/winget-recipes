export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Soundofdarkness',
		repo: 'RuneBook',
	},
	urls: [
		'https://github.com/Soundofdarkness/RuneBook/releases/download/{github.rawTag}/RuneBook-Setup-{version}.exe',
	],
});
