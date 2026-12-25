export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Falcosoft',
		repo: 'vstdriver',
	},
	urls: ['https://github.com/Falcosoft/vstdriver/releases/download/v{version}/vstmididrv.exe'],
});
