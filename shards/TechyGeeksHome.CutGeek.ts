export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'techygeekshome',
		repo: 'CutGeek',
	},
	urls: ['https://github.com/techygeekshome/CutGeek/releases/download/v{version}/CutGeekSetup.exe'],
});
