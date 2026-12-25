export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dawg',
		repo: 'dawg',
	},
	urls: ['https://github.com/dawg/dawg/releases/download/{github.rawTag}/DAWG.Setup.{version}.exe'],
});
