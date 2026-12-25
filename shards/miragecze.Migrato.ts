export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'miragecze',
		repo: 'migrato',
	},
	urls: ['https://github.com/miragecze/migrato/releases/download/v{version}/Migrato.exe'],
});
