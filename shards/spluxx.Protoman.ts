export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'spluxx',
		repo: 'Protoman',
	},
	urls: [
		'https://github.com/spluxx/Protoman/releases/download/{github.rawTag}/Protoman.Setup.{version}.exe',
	],
});
