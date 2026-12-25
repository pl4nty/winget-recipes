export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Canop',
		repo: 'broot',
	},
	urls: ['https://github.com/Canop/broot/releases/download/v{version}/broot_{version}.zip'],
});
