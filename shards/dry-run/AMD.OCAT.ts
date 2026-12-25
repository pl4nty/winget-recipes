export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GPUOpen-Tools',
		repo: 'ocat',
	},
	urls: ['https://github.com/GPUOpen-Tools/ocat/releases/download/v{version}/OCAT_v{version}.exe'],
});
