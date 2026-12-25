export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'evandde',
		repo: 'G4Starter',
	},
	urls: ['https://github.com/evandde/G4Starter/releases/download/v{version}/G4Starter.exe'],
});
