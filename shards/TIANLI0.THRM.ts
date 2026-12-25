export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TIANLI0',
		repo: 'THRM',
	},
	urls: ['https://github.com/TIANLI0/THRM/releases/download/v{version}/THRM-amd64-installer.exe'],
});
