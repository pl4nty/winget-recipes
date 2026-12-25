export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Kajitsy',
		repo: 'Emilia',
	},
	urls: ['https://github.com/Kajitsy/Emilia/releases/download/{version}/EmiliaSetup.exe'],
});
