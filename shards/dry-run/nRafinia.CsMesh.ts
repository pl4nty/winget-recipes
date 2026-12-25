export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nRafinia',
		repo: 'CsMesh',
	},
	urls: ['https://github.com/nRafinia/CsMesh/releases/download/v{version}/csmesh-win-x64.zip'],
});
