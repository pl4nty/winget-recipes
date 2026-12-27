export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'FennyFatal',
		repo: 'RyuSAK',
		tagRegex: /-experimental$/,
	},
	urls: [
		'https://github.com/FennyFatal/RyuSAK/releases/download/{github.rawTag}/RyuSAK-{version}.Setup.exe',
	],
});
