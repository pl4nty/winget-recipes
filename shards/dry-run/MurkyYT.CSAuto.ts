export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MurkyYT',
		repo: 'CSAuto',
	},
	urls: ['https://github.com/MurkyYT/CSAuto/releases/download/{version}/CSAuto_Installer.exe'],
});
