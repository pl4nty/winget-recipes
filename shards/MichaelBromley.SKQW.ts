export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'michaelbromley',
		repo: 'skqw',
	},
	urls: [
		'https://github.com/michaelbromley/skqw/releases/download/{github.rawTag}/SKQW.Setup.{version}-win64.exe',
	],
});
