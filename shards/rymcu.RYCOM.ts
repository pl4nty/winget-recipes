export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rymcu',
		repo: 'RYCOM',
	},
	urls: ['https://github.com/rymcu/RYCOM/releases/download/{version}/RYCOM-{version}-Setup.exe'],
});
