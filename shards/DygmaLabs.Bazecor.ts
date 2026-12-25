export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Dygmalab',
		repo: 'Bazecor',
	},
	urls: [
		'https://github.com/Dygmalab/Bazecor/releases/download/{github.rawTag}/Bazecor-{version}-Setup.exe',
	],
});
