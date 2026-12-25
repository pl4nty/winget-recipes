export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ilime',
		repo: 'Petal',
	},
	urls: [
		'https://github.com/ilime/Petal/releases/download/{github.rawTag}/Petal.Setup.{version}.exe',
	],
});
