export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'manfred-mueller',
		repo: 'ado',
	},
	urls: ['https://github.com/manfred-mueller/ado/releases/download/{github.rawTag}/ado.exe'],
});
