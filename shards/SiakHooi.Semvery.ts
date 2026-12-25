export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'siakhooi',
		repo: 'semvery',
	},
	urls: [
		'https://github.com/siakhooi/semvery/releases/download/{github.rawTag}/semvery-{version}.msi',
	],
});
