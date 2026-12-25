export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RicoSuter',
		repo: 'NSwag',
	},
	urls: ['https://github.com/RicoSuter/NSwag/releases/download/v{version}/NSwagStudio.msi'],
});
