export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tangshimin',
		repo: 'MuJing',
	},
	urls: ['https://github.com/tangshimin/MuJing/releases/download/v{version}/MuJing-{version}.msi'],
});
