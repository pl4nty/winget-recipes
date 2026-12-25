export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Timocop',
		repo: 'BasicPawn',
		tagRegex: /-beta$/,
	},
	urls: ['https://github.com/Timocop/BasicPawn/releases/download/{github.rawTag}/BasicPawn.zip'],
});
