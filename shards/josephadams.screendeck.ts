export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'josephdadams',
		repo: 'screendeck',
	},
	urls: [
		'https://github.com/josephdadams/screendeck/releases/download/{github.rawTag}/screendeck-Setup-{version}.exe',
	],
});
