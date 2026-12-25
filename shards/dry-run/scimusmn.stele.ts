export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'scimusmn',
		repo: 'stele',
	},
	urls: ['https://github.com/scimusmn/stele/releases/download/v{version}/Stele-win-{version}.msi'],
});
