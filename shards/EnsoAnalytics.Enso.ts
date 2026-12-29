export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'enso-org',
		repo: 'enso',
	},
	urls: [
		'https://github.com/enso-org/enso/releases/download/{github.rawTag}/enso-win-x64-{github.rawTag}.exe',
	],
});
