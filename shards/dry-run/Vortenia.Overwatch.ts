export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vorteniahq',
		repo: 'Overwatch',
	},
	urls: ['https://github.com/vorteniahq/Overwatch/releases/download/v{version}/Overwatch.exe'],
});
