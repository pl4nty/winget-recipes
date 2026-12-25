export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ecency',
		repo: 'esteem-surfer',
	},
	urls: [
		'https://github.com/ecency/esteem-surfer/releases/download/{github.rawTag}/Ecency.Setup.{version}.exe',
	],
});
