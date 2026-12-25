export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nu774',
		repo: 'qaac',
	},
	urls: ['https://github.com/nu774/qaac/releases/download/v{version}/qaac_{version}.zip'],
});
