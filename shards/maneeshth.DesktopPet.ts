export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'maneeshth',
		repo: 'yourpetproject',
	},
	urls: [
		'https://github.com/maneeshth/yourpetproject/releases/download/{github.rawTag}/Desktop.Pet.Setup.{version}.exe',
	],
});
