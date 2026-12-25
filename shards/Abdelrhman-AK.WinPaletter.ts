export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Abdelrhman-AK',
		repo: 'WinPaletter',
	},
	urls: [
		'https://github.com/Abdelrhman-AK/WinPaletter/releases/download/{github.rawTag}/WinPaletter.zip',
	],
});
