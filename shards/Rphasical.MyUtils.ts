export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Rphasical',
		repo: 'MyUtils',
	},
	urls: ['https://github.com/Rphasical/MyUtils/releases/download/v{version}/myutils.exe'],
});
