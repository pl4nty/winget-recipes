export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rzander',
		repo: 'ruckzuck',
	},
	urls: ['https://github.com/rzander/ruckzuck/releases/download/{version}/RZGet.exe'],
});
