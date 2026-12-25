export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'spieglt',
		repo: 'winage',
	},
	version: '{version}.0',
	urls: ['https://github.com/spieglt/winage/releases/download/{github.rawTag}/ageSetup.msi'],
});
