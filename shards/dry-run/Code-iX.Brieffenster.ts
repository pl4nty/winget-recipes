export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Matt-17',
		repo: 'Brieffenster',
	},
	urls: ['https://github.com/Matt-17/Brieffenster/releases/download/v{version}/Brieffenster-{version}-x64.msi'],
});
