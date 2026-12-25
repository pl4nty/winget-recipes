export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stanley-projects',
		repo: 'Insomnia',
	},
	urls: [
		'https://github.com/stanley-projects/Insomnia/releases/download/{github.rawTag}/Insomnia.Setup.{version}.exe',
	],
});
