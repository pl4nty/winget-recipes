export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jalyro',
		repo: 'convert',
	},
	urls: [
		'https://github.com/jalyro/convert/releases/download/{github.rawTag}/JalyroConvert-Setup.exe',
	],
});
