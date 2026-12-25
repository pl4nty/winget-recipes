export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'darsono6',
		repo: 'HOTS',
	},
	urls: ['https://github.com/darsono6/HOTS/releases/download/{github.rawTag}/HOTS_Hosts_setup.exe'],
});
