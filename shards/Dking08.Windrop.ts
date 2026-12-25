export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Dking08',
		repo: 'windrop',
	},
	urls: ['https://github.com/Dking08/windrop/releases/download/{github.rawTag}/windrop.exe'],
});
