export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'massimopaganigh',
		repo: 'Sirstrap',
		tagRegex: /-beta$/,
	},
	urls: [
		'https://github.com/massimopaganigh/Sirstrap/releases/download/{github.rawTag}/Sirstrap.CLI.zip',
	],
});
